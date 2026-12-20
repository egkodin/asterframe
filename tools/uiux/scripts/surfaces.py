"""Surface intent and original task-layout recipes. Independent of product vertical."""
import re

# Order matters only inside one clause. A target before "for"/"about" wins:
# a landing page *for* a dashboard is not the dashboard itself.
SIGNALS = (
    ("persuade", r"landing(?: page)?|marketing(?: page| site)?|campaign|pricing page|home ?page|storefront|лендинг[а-я]*|промостраниц[а-я]*"),
    ("read", r"documentation|docs|article|guide|manual|changelog|knowledge base|tutorial|reference page|документаци[а-я]*|руководств[а-я]*|стать[а-я]*"),
    ("experience", r"portfolio|gallery|showcase|exhibition|портфолио|галере[а-я]*|выставк[а-я]*"),
    ("operate", r"dashboards?|analytics|editors?|settings|forms?|workflows?|checkout|inbox|queues?|admin|console|workspace|inventory|booking|onboarding|tasks?|kanban|дашборд[а-я]*|настройк[а-я]*|очеред[а-я]*|редактор[а-я]*|форм[а-я]*"),
)
SURFACES = tuple(mode for mode, _ in SIGNALS)


def infer(text):
    clean = re.sub(r"[-_/]+", " ", text.casefold())
    for clause in re.split(r"\s+(?:for|about|featuring|promoting|of|для|про)\s+", clean):
        for mode, pattern in SIGNALS:
            if re.search(r"\b(?:" + pattern + r")\b", clause):
                return mode
    return None


def resolve(text, requested=None):
    if requested not in (None, "auto", *SURFACES):
        raise ValueError(f"Unknown surface: {requested}")
    if requested in SURFACES:
        return requested, "explicit"
    inferred = infer(text)
    # Never present a guess as a catalog match.
    return (inferred, "inferred") if inferred else ("unspecified", "unresolved")


def task_pattern(mode, query):
    recipes = {
        "read": ("Reference trail", "Question and scope > Table of contents > Answer and example > Related material"),
        "experience": ("Work sequence", "Featured work > Selected pieces > Context and credits > Next piece"),
        "unspecified": ("Content outline", "User goal > Relevant content > Next action"),
    }
    if mode == "operate":
        if re.search(r"\b(settings|forms?|checkout|onboarding|booking|настройк[а-я]*|форм[а-я]*)\b", query, re.I):
            name, sections = "Guided task", "Task and current state > Labeled inputs > Review and submit > Confirmation or recovery"
        elif re.search(r"\b(editors?|workspaces?|редактор[а-я]*)\b", query, re.I):
            name, sections = "Editing workspace", "Document context > Canvas and tools > Inspect changes > Save state and recovery"
        elif re.search(r"\b(inbox|queues?|tasks?|kanban|inventory|очеред[а-я]*)\b", query, re.I):
            name, sections = "Triage queue", "Scope and filters > Work list > Selected item > Contextual action and undo"
        else:
            name, sections = "Decision workspace", "Scope and filters > Key metrics and trends > Source table > Detail and follow-up action"
    else:
        name, sections = recipes[mode]
    # Keep legacy pattern fields; sales-specific slots are deliberately empty.
    return dict(name=name, sections=sections, cta_placement="", color_strategy="", conversion="")


def acceptance(mode):
    """What to *demonstrate*, not a claim that a generated system passed."""
    return {
        "persuade": "At phone width, identify the offer and follow the primary action to its promised destination.",
        "operate": "Complete the main task without a pointer; repeat or interrupt it and verify state, feedback and recovery.",
        "read": "Locate an answer by heading, follow its reference, then return without losing your place.",
        "experience": "Inspect one piece, its context and credits; navigate to the next without relying on motion or hover.",
        "unspecified": "Identify the surface and its main task before signing off a composition.",
    }[mode]

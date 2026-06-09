const fs = require("fs");
const path = require("path");

function readKnowledgeFile(fileName) {
    return fs.readFileSync(
        path.join(__dirname, "knowledge", fileName),
        "utf8"
    );
}

function getRelevantDocument(question) {
    const q = question.toLowerCase();

    const documentRules = [
        {
            file: "emergency-support.txt",
            keywords: [
                "emergency", "urgent", "accident", "hospital", "police",
                "lost passport", "passport lost", "stolen passport",
                "passport was stolen", "missing passport", "theft",
                "medical emergency", "serious problem"
            ]
        },
        {
            file: "grant-agreement.txt",
            keywords: [
                "grant", "grant agreement", "money", "payment",
                "financial support", "scholarship", "funding",
                "installment", "erasmus money"
            ]
        },
        {
            file: "insurance.txt",
            keywords: [
                "insurance", "health insurance", "medical insurance",
                "ehic", "health card", "hospital coverage",
                "healthcare coverage"
            ]
        },
        {
            file: "certificate-of-arrival.txt",
            keywords: [
                "certificate of arrival", "arrival certificate",
                "arrival document", "proof of arrival"
            ]
        },
        {
            file: "certificate-of-attendance.txt",
            keywords: [
                "certificate of attendance", "attendance certificate",
                "mobility dates", "duration certificate",
                "proof of attendance"
            ]
        },
        {
            file: "transcript-of-records.txt",
            keywords: [
                "transcript", "transcript of records", "grades",
                "marks", "ects grades", "course results"
            ]
        },
        {
            file: "learning-agreement.txt",
            keywords: [
                "learning agreement", "la", "ects", "credit recognition",
                "course equivalency", "course equivalence",
                "academic recognition", "study plan"
            ]
        },
        {
            file: "course-changes.txt",
            keywords: [
                "change course", "change courses", "course change",
                "change subject", "change lesson", "modify courses",
                "modify my courses", "drop course", "add course",
                "schedule conflict", "timetable conflict", "course cancellation"
            ]
        },
        {
            file: "arrival-documents.txt",
            keywords: [
                "arrival", "arrive", "after arrival",
                "first days", "first week", "when i arrive"
            ]
        },
        {
            file: "accommodation.txt",
            keywords: [
                "accommodation", "dorm", "dormitory", "flat",
                "apartment", "landlord", "housing", "room",
                "rent", "deposit", "shared flat", "student residence"
            ]
        },
        {
            file: "visa-residence.txt",
            keywords: [
                "visa", "residence", "residence permit",
                "permit", "immigration", "registration",
                "legal stay", "stay permit"
            ]
        },
        {
            file: "before-mobility.txt",
            keywords: [
                "before mobility", "before erasmus", "before departure",
                "before going", "prepare", "preparation", "checklist",
                "documents before", "need before", "before i go",
                "what should i prepare"
            ]
        },
        {
            file: "after-mobility.txt",
            keywords: [
                "after mobility", "after erasmus", "after returning",
                "after return", "finish erasmus", "when i finish",
                "after i come back", "return home"
            ]
        },
        {
            file: "esn-student-life.txt",
            keywords: [
                "esn", "student life", "events", "orientation",
                "friends", "activities", "erasmus community",
                "student network"
            ]
        },
        {
            file: "poland-guide.txt",
            keywords: [
                "poland", "polish", "bydgoszcz", "warsaw",
                "wroclaw", "krakow", "poznan", "gdansk", "lodz"
            ]
        },
        {
            file: "coordinator-support.txt",
            keywords: [
                "coordinator", "international office", "contact",
                "approval", "signature", "academic problem",
                "support", "help", "who should i contact"
            ]
        }
    ];

    for (const rule of documentRules) {
        for (const keyword of rule.keywords) {
            if (q.includes(keyword)) {
                return readKnowledgeFile(rule.file);
            }
        }
    }

    return readKnowledgeFile("coordinator-support.txt");
}

module.exports = getRelevantDocument;
const campuses = [
    { id: 1, code: "AUB", name: "Auburn Campus", city: "Auburn", open: true, programs: ["CS", "IT", "Nursing"] },
    { id: 2, code: "KCC", name: "Kent Campus", city: "Kent", open: true, programs: ["CS", "Business"] },
    { id: 3, code: "SEA", name: "Seattle Center", city: "Seattle", open: false, programs: ["Continuing Ed"] },
    { id: 4, code: "TAC", name: "Tacoma Site", city: "Tacoma", open: true, programs: ["Trades", "IT"] },
    { id: 5, code: "REN", name: "Renton Annex", city: "Renton", open: false, programs: ["ESL", "GED"] }
];

export const getCampuses = (req, res) => {
    return res.status(200).json({
        campuses: campuses });
};

export const getCampusById = (req, res) => {
    const { id } = req.params;
    const campusId = parseInt(id);

    const campus = campuses.find(el => el.id === campusId);

    if(campus) {
        return res.status(200).json({
            message: "Found",
            campus });
    } else {
        return res.status(404).json({
            message: "Not Found" });
    }
};

export const getCampusInfo = (req, res) => {
    return res.status(200).json({
        message: "Campus directory routes",
        routes: [
            "GET / - Base route.",
            "GET /campuses - List all campuses",
            "GET /campuses/:id - Get campus by ID",
            "GET /campuses/about|/info - Info about routes",
            "GET /campuses/search - Get campuses by query"
        ]});
};

export const searchCampuses = (req, res) => {
    const { city, open, program } = req.query;
    let filtered = campuses;

    if(city) {
        filtered = filtered.filter(c => c.city.toLowerCase() === city.trim().toLowerCase());
    }

    if(open !== undefined) {
        const isOpen = open === 'true';
        filtered = filtered.filter(c => c.open === isOpen);
    }

    if(program) {
        filtered = filtered.filter(c => c.programs.includes(program));
    }

    return res.status(200).json({
        campuses: filtered
    });
};
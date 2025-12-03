import input from 'analiza-sync';
import DB from './data/db.js';
import { generateAlphanumericId as idGenerator } from './utils/id_generator.js';

const createReport = (id, terroristName ='Muhammad — unknown last name', weapons, text) => {
    let report = {
        id: idGenerator(8, DB.map(r => r.id)),
        terroristName,
        weapons,
        text
    }
    DB.push(report);
    return report;
}
const getAllReports = (sorted= true) => {
    if (sorted) {
        return DB.sort((a,b) => a.id.localeCompare(b.id));
    }
    else {
        return DB;
    }
}

const getReportById = (id) => {
    // search for report with matching id and throw error if not found
    const report = DB.find(r => r.id === id);
    if (!report) {
        throw new Error(`Report with id ${id} not found`);
    }
    return report;
}


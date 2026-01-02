const moment = require('moment')

const inputFormat = "DD-MM-YYYY";
const outputFormat = "DD/MM/YYYY";

function changeFormatDate(dateInput){
    if(dateInput){
        const momentObj = moment(dateInput, inputFormat);
        const formattedDate = momentObj.format(outputFormat);
        return formattedDate
    }
}

console.log(changeFormatDate("01-01-2026"))
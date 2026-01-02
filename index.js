const moment = require('moment')

const inputDate = "01-01-2026";
const inputFormat = "DD-MM-YYYY";
const outputFormat = "DD/MM/YYYY";

const momentObj = moment(inputDate, inputFormat);
const formattedDate = momentObj.format(outputFormat);

console.log(formattedDate);
//write a function that gets months from theyre corresponding number.

function getMonthName (monthNumber) {
    const months = [
        "january",
        "febuary",
        "march",
        "april",
        "may",
        "june",
        "july",
        "august",
        "september",
        "october",
        "November",
        "December",

    ];
    if (monthNumber >=1 && monthNumber <=12) {
        return months[monthNumber - 1];
    }
    else{
        return "Invalid month";
    }
}

module.exports = getMonthName;
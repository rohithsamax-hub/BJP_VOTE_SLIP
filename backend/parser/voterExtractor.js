function cleanTeluguName(text){

    if(!text) return text;

    return text
        .replace(/([అ-హ])\s+([ా-ౌృెేైొోం్])/g, "$1$2")
        .replace(/\s+/g," ")
        .trim();

}



function cleanText(text) {

    return text

        .replace(/&#x20;/g, " ")
        .replace(/\x00/g, "")
        .replace(/\r/g, "")
        .replace(/\u00A0/g, " ")
        .replace(/[ \t]+/g, " ")
        .replace(/\n{2,}/g, "\n")
        .normalize("NFC")
        .trim();

}



function fixTelugu(text){

    return text

        .replace(/ఓ\s*ట\s*రు\s*పే\s*రు/gi,"ఓటరు పేరు")
        .replace(/త\s*ం\s*డి\s*పే\s*రు/gi,"తండ్రి పేరు")
        .replace(/భ\s*ర\s*్త\s*పే\s*రు/gi,"భర్త పేరు")
        .replace(/త\s*ల్లి\s*పే\s*రు/gi,"తల్లి పేరు")
        .replace(/ఇ\s*ం\s*టి\s*సంఖ్య?/gi,"ఇంటి సంఖ్య")
        .replace(/వ\s*య\s*సు/gi,"వయసు")
        .replace(/లి\s*ం\s*గము/gi,"లింగము");

}





function extractVoters(text){

    const voters=[];


    const blocks=text.split(
        /గా\s*\.?\s*పం\.ఓ\.జా\s*\.?\s*వ\.సం\./
    );



    for(let block of blocks){


        if(!block.includes("ఓటరు"))
            continue;



        let clean = fixTelugu(cleanText(block));



        let voter={

            epic:null,
            serial_no:null,
            name:null,
            father_name:null,
            house_no:null,
            age:null,
            gender:null,
            booth_no:null,
            polling_station:null

        };




        // EPIC

        const epic = clean.match(/[A-Z]{3}[0-9]{7}/);

        if(epic)
            voter.epic = epic[0];





        // Serial Number

        const serial = clean.match(
            /వ\.?\s*సం\.?\s*(\d+)/
        );

        if(serial)
            voter.serial_no = Number(serial[1]);






        // Name

        const name = clean.match(
            /ఓటరు\s*పేరు\s*[:：]?\s*([^\n]+)/
        );


        if(name)
            voter.name = cleanTeluguName(name[1]);






        // Father / Husband / Mother

        const relation = clean.match(
            /(?:తండ్రి|భర్త|తల్లి)\s*పేరు\s*[:：]?\s*([^\n]+)/
        );


        if(relation)
            voter.father_name = cleanTeluguName(relation[1]);







        // House Number

        const house = clean.match(
            /ఇంటి\s*సంఖ్య\s*[:：]?\s*([^\n]+)/
        );


        if(house)
            voter.house_no = house[1].trim();






        // Age

        const age = clean.match(
            /వయసు\s*[:：]?\s*(\d+)/
        );


        if(age)
            voter.age = Number(age[1]);







        // Gender

        const gender = clean.match(
            /లింగము\s*[:：]?\s*([^\n]+)/
        );


        if(gender)
            voter.gender = gender[1].trim();







        if(voter.epic){

            voters.push(voter);

        }


    }



    return voters;


}



module.exports = extractVoters;
import axios from 'axios';
import xml2js from 'xml2js';

async function buscarContinentes(){

    const xmlPayload = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <ListOfContinentsByName xmlns="http://www.oorsprong.org/websamples.countryinfo">
    </ListOfContinentsByName>
  </soap:Body>
</soap:Envelope>`

    const url = `http://webservices.oorsprong.org/websamples.countryinfo/CountryInfoService.wso`

    const header = {
        headers: {
            'Content-Type': 'text/xml;charset=utf-8',
            'SOAPAction': 'ListOfContinentsByName'
    }
    }

    try {

        const response = await axios.post(url, xmlPayload, header)

        if(!response){
            return console.log('Erro ao realizar consulta.')
        }

        const parser = new xml2js.Parser({explicitArray: false})

        const responseBruto = response.data
      
        parser.parseString(responseBruto, (err, result) => {

            if(err) throw err;

            const enve = result['soap:Envelope']['soap:Body']['m:ListOfContinentsByNameResponse']['m:ListOfContinentsByNameResult']['m:tContinent'];
            
            if(Array.isArray(enve)){
            for(let e of enve){

                let code = e['m:sCode']
                let name = e['m:sName']

                console.log('Continente criado (simulando)')
                console.log(`Code ${code} e name ${name}`)

            }
            }
            
          
        })


    }catch(err){

        console.log('Erro ao fazer consulta na API: ', err)

    }

   
}

buscarContinentes();
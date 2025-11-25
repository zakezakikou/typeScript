 export const getDate = (lat:number, long:number):string=>{
     const date = new Date().toISOString().split("T")[0];
   console.log(date)

 return`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&hourly=temperature_2m&current=temperature_2m,relative_humidity_2m,is_day,apparent_temperature,wind_speed_10m&timezone=Europe%2FLondon&start_date${date}&end_date${date}`

 }

 
 
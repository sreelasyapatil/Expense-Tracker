
export function createToday(){
  const currentDate = new Date() ;
  const today = currentDate.getFullYear()+"-"+
                (currentDate.getMonth() + 1 )+"-"+
                currentDate.getDate() ;
  return today ;
}  

export function createDateString(date){

  const thisDate = new Date(date);
  const dateString = thisDate.getFullYear()+"-"+
                     (thisDate.getMonth()+1)+"-"+
                     thisDate.getDate() ;
  return dateString ;

}

export function startAndEndDate(date){
  
  const startDate = new Date(date);
  const day = startDate.getDay() ;
  console.log(startDate.getDate(),startDate.getDay());
  startDate.setDate(startDate.getDate()-day);
  
  const endDate = new Date(date);
  endDate.setDate(endDate.getDate()+(6-day));

  const week = {
    start:createDateString(startDate),
    end:createDateString(endDate)
  }
  console.log("Week",week)
  return week ;

}

export function monthDates(date){
  const year = date.getFullYear();
  const month = date.getMonth();
  const startDate = new Date(year,month,1);
  const endDate = new Date(year,month+1,1);
  const Month = {
    start:startDate,
    end:endDate
  } 
  return Month ;
}
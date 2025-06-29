import { createDateString } from "./Dates";

export function DataSum( data ){
    console.log(data);
    const dates = [] ,amounts = [];
    const categoryTotals = new Map();
    for( const item of data ){
        dates.push(createDateString(item.date));
        let sum = 0;
        for( const expense of item.expenses ){
            const { category, amount } = expense ;
            sum+=amount ;
            if( categoryTotals.has(category) )
                categoryTotals.set(category,categoryTotals.get(category)+amount) ;
            else categoryTotals.set(category,amount);
        }
        amounts.push(sum);
    }
    const Categories = [...categoryTotals.keys()];
    const Amounts = [...categoryTotals.values()];
    console.log(Categories,Amounts,dates,amounts);
    return {Categories,Amounts,dates,amounts} ;
}



// #region globals
const contentSection = document.getElementById('content');
let currentData=null;
// #endregion

initApp()


// #region model code
function getData(){
    console.log('getData');

return JSON.parse(localStorage.getItem("toDoApp_v1")) 
}

function saveData(myData){
    console.log('saveData');
    let serializedData=JSON.stringify(myData)

    localStorage.setItem("toDoApp_v1", serializedData);
}

function makeNewData(){ 
    console.log('makeNewData');
// dummy data husk at tømme lister inden deployment
   let newData={
darkMode:false,
lists:[
    {
        listName:"list 1",
        items:[{name:"item 1",done:false},{name:"item 2",done:true},{name:"item 3",done:false}]
    },
    {
        listName:"indkøb",
        items:[{name:"kød",done:false},{name:"salat",done:true},{name:"sovs",done:false}]
    }
]
   }
console.warn('new data created - remember to delete dummy data before deployment')
   return newData;
}


// #endregion model code

// #region controller code

function initApp(){
    console.log('initApp');
    
    //hent data
    currentData=getData()

// evaluer data
    if (currentData==null) {
// vi har ikke data
        currentData=makeNewData()
        saveData(currentData)
    }


    // vis data til bruger
    

// #endregion controller code   

// #region view code

// #endregion view code



const students =[
    {name:'Taskin',age:25},
    {name:'Ahmad',age:15},
    {name:'salman',age:35},
    {name:'Navid',age:61},
    {name:'Mahdi',age:41},
    {name:'Hasan',age:50},
    {name:'Hasan',age:50},
];
const findName = students.find(student => student.name.includes('n'));
console.log(findName);


const findName1 =students.find(student => student.name==='Mushfique');
// console.log(findName1);


export type PartType='CPU'|'Motherboard'|'GPU'|'RAM'|'Cooler'|'Storage'|'PSU'|'Case';
export type Part={id:string;type:PartType;name:string;brand:string;price:number;socket?:string;memory?:string;ramType?:string;form?:string;watts?:number;length?:number;maxGpu?:number;maxCooler?:number;slots?:number;capacity?:string;interface?:string;tdp?:number;description:string};
export const categories:PartType[]=['CPU','Motherboard','GPU','RAM','Cooler','Storage','PSU','Case'];
export const catalog:Part[]=[
{id:'cpu1',type:'CPU',name:'Ryzen 5 7600',brand:'AMD',price:199,socket:'AM5',tdp:65,description:'6 cores · 12 threads · AM5'},
{id:'cpu2',type:'CPU',name:'Ryzen 7 7800X3D',brand:'AMD',price:369,socket:'AM5',tdp:120,description:'8 cores · 16 threads · Gaming'},
{id:'cpu3',type:'CPU',name:'Core i5-14600K',brand:'Intel',price:299,socket:'LGA1700',tdp:125,description:'14 cores · 20 threads'},
{id:'mb1',type:'Motherboard',name:'B650 Gaming Plus WiFi',brand:'MSI',price:169,socket:'AM5',ramType:'DDR5',form:'ATX',slots:4,description:'AM5 · DDR5 · ATX'},
{id:'mb2',type:'Motherboard',name:'B760M DS3H DDR4',brand:'Gigabyte',price:119,socket:'LGA1700',ramType:'DDR4',form:'Micro-ATX',slots:4,description:'LGA1700 · DDR4 · Micro-ATX'},
{id:'mb3',type:'Motherboard',name:'Z790 AORUS Elite AX',brand:'Gigabyte',price:249,socket:'LGA1700',ramType:'DDR5',form:'ATX',slots:4,description:'LGA1700 · DDR5 · ATX'},
{id:'gpu1',type:'GPU',name:'GeForce RTX 4070 SUPER',brand:'NVIDIA',price:649,length:300,watts:220,description:'12 GB · 300 mm · 220 W'},
{id:'gpu2',type:'GPU',name:'Radeon RX 7800 XT',brand:'AMD',price:529,length:320,watts:263,description:'16 GB · 320 mm · 263 W'},
{id:'ram1',type:'RAM',name:'Vengeance 32 GB DDR5 6000',brand:'Corsair',price:109,ramType:'DDR5',capacity:'32 GB',description:'2 × 16 GB · DDR5-6000'},
{id:'ram2',type:'RAM',name:'Fury Beast 32 GB DDR4 3200',brand:'Kingston',price:69,ramType:'DDR4',capacity:'32 GB',description:'2 × 16 GB · DDR4-3200'},
{id:'cool1',type:'Cooler',name:'AK400',brand:'DeepCool',price:39,socket:'AM5 / LGA1700',maxCooler:155,description:'Air cooler · 155 mm'},
{id:'cool2',type:'Cooler',name:'Liquid Freezer III 240',brand:'Arctic',price:89,socket:'AM5 / LGA1700',description:'AIO liquid cooler · 240 mm'},
{id:'ssd1',type:'Storage',name:'990 EVO Plus 1 TB NVMe',brand:'Samsung',price:89,interface:'M.2 NVMe',description:'1 TB · M.2 NVMe PCIe'},
{id:'ssd2',type:'Storage',name:'870 EVO 1 TB SATA',brand:'Samsung',price:79,interface:'2.5-inch SATA',description:'1 TB · 2.5-inch SATA'},
{id:'psu1',type:'PSU',name:'RM750e 750 W 80+ Gold',brand:'Corsair',price:109,watts:750,description:'750 W · 80+ Gold'},
{id:'psu2',type:'PSU',name:'CV550 550 W 80+ Bronze',brand:'Corsair',price:59,watts:550,description:'550 W · 80+ Bronze'},
{id:'case1',type:'Case',name:'4000D Airflow',brand:'Corsair',price:99,maxGpu:360,maxCooler:170,description:'ATX · GPU até 360 mm · Cooler até 170 mm'},
{id:'case2',type:'Case',name:'Pop Mini Air',brand:'Fractal Design',price:89,maxGpu:365,maxCooler:170,description:'Micro-ATX / Mini-ITX · GPU até 365 mm'}
];
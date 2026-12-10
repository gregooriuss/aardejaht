console.log("Mäng algas");

const playername = "Mängija";

console.log(playername);

let playerx=2;
let playery=4;

console.log(playername? " on asukohal x= "+playerx+"y= "+playery);

const map=[
"##########",
"#...##.T.#",
"#.#....#.#",
"#.#T##.#.#",
"#.#.##.#.#",
"#........#",
"##########",
];


const board=document.getElementById("board");
board.style.gridTemplateColumns="repeat("+map[0].length+ ",48px)";
for(let y=0;y<map.length;y++){
    let row=map[y];
    
    for (let X=0;X<row.length;x++){
        let title=row[x];
        const cell=document.createElement("div");
        cell.className="cell";
        if (tile==="1"){
            cell.classList.add("wall");
       }

       if (tile==="T"){
        cell.textContent="💰";
       }
       if (x===playerx&&y===playery){
        cell.textContent="👀";
       }
       
       board.appendChild(cell);
    }
}
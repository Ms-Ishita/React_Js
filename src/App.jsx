// import React from "react";
// import profilePic from "./media/WIN_20250817_11_24_38_Pro.jpg";

// const user = {
//   name: "Ms-Ishita and Mr-Phantom😊",
//   imageUrl: profilePic,
//   imageSize: "300px",
//   imageAlt: "Ms-Ishita",
// };

// export default function App() {
//   return (
//     <>
//       <h1>{user.name}</h1>
//       <img
//         className="avatar"
//         src={user.imageUrl}
//         alt={`Photo of ${user.name}`}
//         style={{
//           width: user.imageSize,
//           height: user.imageSize,
//           borderRadius: "50%",
//           boxShadow: "0 0 10px rgba(0,0,0,0.5)",
//           objectFit: "cover",
//         }}
//       />
//     </>
//   );
// }

import React from "react";
function Square({value, onclck}){
  return (
    <button className ="square" onClick={onCLick}>
      {value}
    </button>
  );
}

function Board({xIsNext, squares, onPlay}){
  function handleClick(i){
    if(calculatewinner(squares)||squares[i]){
      return;
    }
    const nextSquare = squares.slice();
    if(xIsNext){
      nextSquare[i]='X';
    }
    else{
      nextSquare[i]='0';
    }
    onPlay(nextSquare);
  }

  const winner = calculatewinner(squares);
  let status;
  if(winner){
    status = 'winner: '+ winner;
  }
  else {
    status = 'Next player: '+ (xIsNext ? 'X' : '0');
  }
  



}
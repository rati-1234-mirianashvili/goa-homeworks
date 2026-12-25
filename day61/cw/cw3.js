let movieName = prompt("შეიყვანეთ საყვარელი ფილმის სახელი:");
let genre = prompt("შეიყვანეთ ფილმის ჟანრი:");
let year = prompt("შეიყვანეთ გამოსვლის წელი:");


let movieInfo = "ჩემი საყვარელი ფილმია " + movieName +
", მისი ჟანრია " + genre +
" და გამოსვლის წელია " + year + ".";

console.log(movieInfo);


console.log("სიმბოლოების რაოდენობა:", movieName.length);


console.log(movieName.length > 5);
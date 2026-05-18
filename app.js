const text = document.getElementById("h1");
const green = document.querySelector("button");

green.addEventListener("click", async (e) => {
	const a = await fetch("https://api.adviceslip.com/advice", {
		method: "GET",
	});
	const data = await a.json();

	console.log(data);

	text.textContent = data.slip.advice;
	return data;
});

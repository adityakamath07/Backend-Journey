async function getUser() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
  console.log("Status:", response.status);
  const data = await response.json();
  console.log(data.name, data.email);
}
getUser();
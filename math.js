// export const  sum = (a,b)=>a+b;
// export const  mul = (a,b)=>a*b;
// export const  g = 9.8;
// export  const  PI = 3.14;
async function fetchData() {
    try {
        const response = await fetch('https://api.example.com/data'); // Pauses until fetch resolves
        const data = await response.json(); // Pauses until json parsing resolves
        console.log(data);
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
        throw error; // Propagate the error
    }
}

fetchData()
    .then(result => console.log('Data fetched successfully:', result))
    .catch(err => console.error('Failed to fetch data:', err));
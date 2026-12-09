// TODO: Store the API's base URL in a constant
// TODO: Use fetch() with .then() to get all books and log them to the console

const BASE_URL = 'https://matthew-dean-brown.github.io/lifechoices_api'
fetch(`${BASE_URL}/books`)
.then(response => {
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`)
  }

  return response.json()
})
.then(data => {

    console.log(data.books)
  })
.catch(error => {
  
    console.error("Error fetching books:", error)
  })

// TODO: Rewrite the same request as an async function using async/await
async function findALLbooks() {
    try {
       const res = await fetch('https://matthew-dean-brown.github.io/lifechoices_api')
       if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`)
    } 
       const data = await res.json()
       console.log(data.books)
    
  } catch (error) {
    
    }
        console.error("Error fetching books:", error)
  }
  findALLbooks()
// TODO: Fetch a single book by its id and log its title and year using a template literal

async function fetchBookById(id) {
    try {
        const res = await fetch(`${BASE_URL}/books/${id}`)
        if (!res.ok) {
            throw new Error(`HTTP error! Status: ${res.status}`)
        }
        const data = await res.json()
        console.log(`Title: ${data.title}, Year: ${data.year}`)
    } catch (error) {
        console.error("Error fetching book by ID:", error)
    }
  }
fetchBookById(4)
// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)
fetchBookById(999)




// TODO: Wrap your requests in try...catch and log a friendly error message
try {
    fetchBookById(999)
} catch (error) {
    console.error("Error occurred while fetching book:", error)
}

// TODO: Fetch the authors and the members at the same time using Promise.all()
async function fetchAuthorsAndMembers() {
    try {
        const [authorsResponse, membersResponse] = await Promise.all([
            fetch(`${BASE_URL}/authors`),
            fetch(`${BASE_URL}/members`)
        ]);

        if (!authorsResponse.ok || !membersResponse.ok) {
            throw new Error("Failed to fetch authors or members");
        }

        const [authors, members] = await Promise.all([
            authorsResponse.json(),
            membersResponse.json()
        ]);

        console.log("Authors:", authors);
        console.log("Members:", members);
    } catch (error) {
        console.error("Error fetching authors and members:", error);
    }
}
fetchAuthorsAndMembers()
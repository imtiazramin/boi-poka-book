import React, { Suspense } from 'react';

import Book from "../Book/Book";





const Books = ({ data }) => {

    // const [allBooks,setAllBooks]=useState([]);

    //     useEffect(()=>{
    //         fetch("bookData.json")
    //         .then(res=>res.json())
    //         .then(data=>setAllBooks(data))
    //     },[])
    // console.log(allBooks)

    // const bookPromise=fetch('bookData.json').then(res=>res.json())

    return (
        <div>
            <h1 className='text-3xl text-center font-bold pb-16'>Books</h1>
            {/* <Book allBooks={allBooks}></Book> */}


            {/* <Suspense fallback={<span>Loading</span>}>
                <Book bookPromise={bookPromise}></Book>
            </Suspense> */}





            <Suspense fallback={<span>Loading</span>}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {
                        data.map((singleBook) => <Book key={singleBook.bookId} singleBook={singleBook}></Book>)
                    }
                </div>
            </Suspense>




        </div>
    );
};

export default Books;
import {  Star } from "lucide-react";
import { Link } from "react-router";


const Book = ({ singleBook }) => {
    
    const { bookName, image, category, bookId, rating, tags,yearOfPublishing,publisher} = singleBook
    return (
       <Link to={`/bookDetails/${bookId}`}>
       <div className="card bg-base-100 w-{380px} shadow-sm">

            <figure className="w-5/6 rounded-2xl mx-auto p-8  my-6 bg-gray-50 ">
                <img className="h-30 w-20"
                    src={image}
                    alt="Books" />
            </figure>

            <div className="flex items-center ml-8 gap-5 ">
                {
                    tags.map((tag) => <h2 className="  py-1.5 px-3 rounded-3xl bg-gray-100 text-green-600 font-semibold">{tag}</h2>)
                }
            </div>

            <div className="card-body">
                <h2 className="card-title">
                    {bookName}
                    <div className="badge badge-secondary ">{yearOfPublishing}</div>
                </h2>
                <p >By : {publisher}</p>
                <hr className="border-b-2 border-dotted border-gray-300" />
                <div className="card-actions justify-between">
                    <div className="font-semibold ">{category}</div>
                    <div className="font-semibold flex gap-1.5 items-center">{rating}<Star></Star></div>
                </div>
            </div>
        </div>
       </Link>
        
      
    );
};

export default Book;
import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoredDB } from '../../components/utility/addToDB';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

  import { ToastContainer, toast } from 'react-toastify';

const MySwal = withReactContent(Swal)

const BookDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id)
  const data = useLoaderData()
  const singleBook = data.find((book) => book.bookId === bookId)
  const { image, bookName, author, review, publisher, rating, totalPages, yearOfPublishing } = singleBook
  console.log(singleBook)




  const hendleMarkAsRead = id => {

   
// Swal.fire({
//   title: "Good job!",
//   text: "You clicked the button!",
//   icon: "success"
// });
 toast("Wow so easy!")
    addToStoredDB(id)
  }



  return (
    <div className='flex my-12 gap-10'>
      <div>
        <img className='h-4/6 mt-16 w-{1100px} p-15 bg-gray-50' src={image} alt="" />
      </div>
      <div>
        <h1 className='my-2'>{bookName}</h1>
        <h3 className='my-4'>by : {author}</h3>
        <h3 className='my-4'>Fiction</h3>
        <p className='my-4'>Review : {review}</p>
        
 <ToastContainer />
        <div>
          <div className="overflow-x-auto my-2">
            <table className="table">

              <tbody>
                <tr className='my-2'>
                  <td>Number of Pages:</td>
                  <td className='font-bold'>{totalPages}</td>
                </tr>

                <tr>
                  <td>Publisher :</td>
                  <td className='font-bold'>{publisher}</td>
                </tr>

                <tr>
                  <td>Year of Publishing :</td>
                  <td className='font-bold'>{yearOfPublishing}</td>
                </tr>

                <tr>
                  <td >Rating : </td>
                  <td className='font-bold'>{rating}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <button onClick={() => hendleMarkAsRead(id)} className="btn btn-outline m-3 my-2">Mar as Read</button>
          <button className="btn btn-info m-3 my-2">Add to Wishlist</button>
        </div>
      </div>



    </div>
  );
};

export default BookDetails;
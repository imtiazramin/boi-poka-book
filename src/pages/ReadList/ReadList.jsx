import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook } from '../../components/utility/addToDB';
import Book from '../Book/Book';

const ReadList = () => {
    const [readList, setReadList] = useState([])
    const [sort,setSort]=useState([])
    const data = useLoaderData()
    // console.log(data)
    console.log(readList)
    useEffect(() => {

        const storedBookData = getStoredBook()
        const convertedStoredBooks = storedBookData.map(id => parseInt(id))
        const myReadList = data.filter(book => convertedStoredBooks.includes(book.bookId))
        const readMore = myReadList;
        setReadList(readMore)
    }, [])

    const hendleSort=(type)=>{
        setSort(type)
        if(type==="pages"){
            const sortedByPage=[...readList].sort((a,b)=>a.totalPages-b.totalPages)
            setReadList(sortedByPage)
        }
        if(type==="rating"){
            const sortedByRating=[...readList].sort((a,b)=>a.rating-b.rating)
            setReadList(sortedByRating)
        }
    }
    return (
        <div>
            <details className="dropdown">
                <summary className="btn m-1">sort by : {sort?sort:""}</summary>
                <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                    <li><a onClick={()=>hendleSort("pages")}>pages</a></li>
                    <li><a onClick={()=>hendleSort("rating")}>rating</a></li>
                </ul>
            </details>
            <Tabs>
                <TabList>
                    <Tab>Read Book List</Tab>
                    <Tab>My Wish List</Tab>
                </TabList>

                <TabPanel>
                    <h2>Book I Read : {readList.length}</h2>
                    {
                        readList.map(b => <Book key={b.bookId} singleBook={b}></Book>)
                    }
                </TabPanel>
                <TabPanel>
                    <h2>My Wish Read</h2>
                </TabPanel>
            </Tabs>
        </div>
    );
};

export default ReadList;
import React from 'react'
import "../../assets/css/Categories.css"
import { useState } from "react"
import Modal from '../../common/components/ModalData'
import ModalData from '../../common/components/ModalData'
import Table from '../../common/components/Table'
import 'remixicon/fonts/remixicon.css';

function Categories() {
    const [isopen, setIsOpen] = useState(false)
    function Toggle() {
        setIsOpen(!isopen)
    }
    return (
        <div className="categories-container">
            <div className="categories-controls">
                <select className="categories-select">
                    <option>All Categories</option>
                    <option>one</option>
                    <option>two</option>
                </select>
                <input type="text" className="categories-input" placeholder='Search here' />
                <button className="categories-add-button" onClick={Toggle}>Add</button>

            </div>

            <ModalData isOpen={isopen} toggle={Toggle} title='Ecommerce Here' btnSave="SUBMIT" btnCancel="REMOVE"
                modalbody={() => (
                    <>
                        <input type="text" placeholder='enter your name' />
                        <input type="text" placeholder='enter your name' />
                    </>
                )}

            />
            <Table headings={["one", "two", "three", "Edit", "Delete"]} data={["data1", "data2", "data3", "ri-pencil-line", "ri-delete-bin-line"]} />
            {/* <table className="categories-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Name</th>

                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>hello</td>
                        <td>hello</td>


                    </tr>
                </tbody>
            </table> */}

            <div className="categories-pagination">
                <button className="pagination-button">👈 Previous</button>
                <button className="pagination-button">Next 👉</button>
            </div>
        </div>)
}

export default Categories
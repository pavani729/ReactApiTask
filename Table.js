import React from 'react'
import "../../assets/css/Categories.css"
import 'remixicon/fonts/remixicon.css';

function Table({ headings, data }) {
    return (
        <table className="categories-table">
            <thead>
                <tr>

                    {headings.map((item) => (

                        <th>{item}</th>
                    ))}
                </tr>


            </thead>
            <tbody>
                <tr>
                    {data.map((item, index) => (
                        <td key={index}>
                            {item.startsWith("ri-") ? (
                                <i className={item}></i> // render icon
                            ) : (
                                item // render text
                            )}
                        </td>
                    ))}
                </tr>
            </tbody>
        </table>

    )
}

export default Table
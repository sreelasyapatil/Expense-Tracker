import React from 'react'
import { BiSolidCategory } from "react-icons/bi";
import { LuIndianRupee } from "react-icons/lu";
import { TbCalendarWeek } from "react-icons/tb";
import { MdCalendarMonth } from "react-icons/md";
import { MdToday } from "react-icons/md";
import { TiThMenu } from "react-icons/ti";
import { Link } from 'react-router-dom'

function SideBar() {
  return (
        
    <div >
           <div className="d-flex flex-column p-3 bg-light" style={{ width: "250px",height:"90vh" }}>
          <a href="/" className="text-decoration-none d-flex align-items-center text-dark mb-3">
            <span className="fs-4">
              <TiThMenu /> Menu
            </span>
          </a>
          <hr />
          <ul className="nav nav-pills text-dark flex-column mb-auto">
            <li className="nav-item">
              <Link to="category" className="nav-link text-dark">
                <BiSolidCategory className="me-2" /> Categories
              </Link>
            </li>
            <li>
              <Link to="" className="nav-link text-dark">
                <LuIndianRupee className="me-2" /> Expenses
              </Link>
            </li>
            <span className="fs-4 mt-3">
              Reports
            </span>
            <hr />
            <li>
              <Link to="daily" className="nav-link text-dark">
                <MdToday className="me-2" /> Day wise
              </Link>
            </li>
            <li>
              <Link to="weekly" className="nav-link text-dark">
                <TbCalendarWeek className="me-2" /> Weekly
              </Link>
            </li>
            <li>
              <Link to="monthly" className="nav-link text-dark">
                <MdCalendarMonth className="me-2" /> Monthly
              </Link>
            </li>
          </ul>
        </div>
        </div>

)
}

export default SideBar
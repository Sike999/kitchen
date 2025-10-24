import { Fragment } from "react";
import React, {useLayoutEffect} from "react";
import gsap from "gsap";
import Header from './components/header'
import Footer from './components/footer.jsx'
import TypesSection from "./components/TypesSection.jsx";
import types from "./types.js";
import './index.css'
export default function Catalogue() {
    return(
        <Fragment>
            <Header head={""}/>
            <TypesSection list={types.types}/>
            <Footer/>
        </Fragment>
    )
}
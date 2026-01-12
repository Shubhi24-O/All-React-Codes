//in react return is capable of returning a single element - but the single element can
//                                                           have children elements
//in jsc we write code as a combinaation of html and js

function Header(){

    return(

        <header>
            <h1>My Website</h1>

            <nav>
                <ul>
                    <li><a href="#">Home</a></li>
                    <li><a href= "#">About</a></li>
                    <li><a href="#">Services</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </nav>
            <hr></hr>
        </header>
    )

}
export default Header;
import Link from "next/link";

export default function services(){
    
    return(
        <>
        <Link href="/home"> back to home page </Link>
            <p> this is the services page now</p> <br />
            <ol >
                <Link href="/home/services/webdevelopment"> <li>Web development</li> </Link>
                <Link href="/home/services/appdev"> <li>App development</li> </Link>
                <li>Ui/Ux designs</li>
            </ol>
        </>
    )
}
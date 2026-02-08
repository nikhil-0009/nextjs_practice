import Link from "next/link";

export default function webdevelopment(){
    return(
        <>
        <Link href="/home"> Return to home</Link>
        <p> this is a web development page</p>

        <Link href="/home/services/appdev"> Return to App development Page</Link>
        </>
    )
}
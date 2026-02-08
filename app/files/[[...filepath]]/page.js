
export default async function file({params}){

    const {filepath}=await params
    console.log(filepath);
    return(<>
    <h1> the file path is /{filepath?.join("/")}</h1>
    </>)
}
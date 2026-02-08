export default async function webId({params}){
    const { webId } = await params;
    console.log(webId);

    return(
        <>
        <h1>Web Development service ID: {webId}</h1>
        </>
    )
}
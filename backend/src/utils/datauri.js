import DataUriParser from "datauri";
import path from "path";

const getDataUri = (file) => {
    const parser = new DataUriParser();
    const extName = path.extname(file.orignalname).toString();
    return parser.format(extName, file.buffer);
}

export default getDataUri;
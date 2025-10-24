import fs from 'fs';

const readStream = fs.createReadStream('data.txt', 'utf8');

const writeStream = fs.createWriteStream('destination.txt');

readStream.on('error', (err) => {
    console.error('Error! Cant open the file');
    console.error(`Error message: ${err.message}`);
    // we close the stream if the error occurs on this level to avoid memory leaks while reading

    writeStream.end();
});

writeStream.on('finish', () => {
    console.log('The operation is complete');
    // we should see this message when the write stream is finished even if an error occurred while reading the stream
});

writeStream.on('error', (err) => {
    console.error(`Error message: ${err.message}`);
    //we close the stream if the error occurs on this level to avoid memory leaks while writing
    readStream.destroy();
});


readStream.pipe(writeStream);

QueryDocs will:
1. Accept the PDF.
2. Extract its text.
3. Break the text into smaller chunks.
4. Convert those chunks into vector embeddings.
5. Store embeddings in a vector database.
6. Search for relevant chunks when the user asks a question.
7. Send the retrieved context to an LLM.
8. Generate an answer based on the document.


===============================
upload PDF
1. Ingestion pipeline :

1. User uploads PDF
React frontend → Express AP

2. Validate file
PDF type, file size, file integrity and upload limits

3. Multer
Receive file and temporarily handle it

4. ImageKit / Cloud storage
Store original PDF and obtain its URL/file ID


5. PDF text extraction
Extract text and page information


6. Text chunking
Split extracted text into smaller chunks


7. Generate embeddings
Convert each chunk into a vector


8. Pinecone
Save vectors + chunk text + metadata


9. MongoDB
Save document metadata and processing status

----------------------------
user input
2. Retrival pipeline


1. User asks a question
2. Backend receives question
3. Generate query embedding
Convert the entire question into a vector
4. Search Pinecone
Find the most semantically similar vectors
5. Retrieve relevant chunks
For example, top 5 relevant chunks
6. Construct prompt
System instructions + retrieved context + question
7. Send prompt to Groq LLM
8. Generate answer
Stream response to React frontend
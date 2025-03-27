import { BlobServiceClient } from '@azure/storage-blob';
import { Injectable } from '@nestjs/common';
import { Readable } from 'stream';

@Injectable()
export class AzureStorageService {
  private readonly blobServiceClient: BlobServiceClient;
  private readonly containerName = 'hsf-stage/austria/dash-board';

  constructor() {
    this.blobServiceClient = new BlobServiceClient(
      `${process.env.AZURE_STORAGE_SAS_URL}?${process.env.AZURE_STORAGE_SAS_TOKEN}`,
    );
  }

  async uploadFile(
    file: Buffer,
    fileName: string,
    mimeType: string,
    folderName: string,
  ): Promise<string> {
    const containerClient = this.blobServiceClient.getContainerClient(
      this.containerName,
    );

    const blobName = `${folderName}/${fileName}`;
    const blobClient = containerClient.getBlockBlobClient(blobName);

    const stream = Readable.from(file);
    await blobClient.uploadStream(stream, file.byteLength, undefined, {
      blobHTTPHeaders: { blobContentType: mimeType },
    });

    return blobClient.url;
  }
}

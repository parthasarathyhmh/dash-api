import { BlobServiceClient } from '@azure/storage-blob';
import { Injectable } from '@nestjs/common';
import { Readable } from 'stream';

@Injectable()
export class AzureStorageService {
  private readonly blobServiceClient: BlobServiceClient;
  private readonly containerName = 'hsf-stage/austria/bannerImage';

  constructor() {
    this.blobServiceClient = new BlobServiceClient(
      `${process.env.AZURE_STORAGE_SAS_URL}?${process.env.AZURE_STORAGE_SAS_TOKEN}`,
    );
  }

  async uploadFile(
    file: Buffer,
    fileName: string,
    mimeType: string,
  ): Promise<string> {
    const containerClient = this.blobServiceClient.getContainerClient(
      this.containerName,
    );
    const blobClient = containerClient.getBlockBlobClient(fileName);

    const stream = Readable.from(file);
    await blobClient.uploadStream(stream, file.byteLength, undefined, {
      blobHTTPHeaders: { blobContentType: mimeType },
    });

    return blobClient.url;
  }
}

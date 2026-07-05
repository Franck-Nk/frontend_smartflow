import { v4 as uuidv4 } from 'uuid'

/** Token unique encodé dans le QR Code du billet participant. */
export function generateQrCode(): string {
  return uuidv4()
}

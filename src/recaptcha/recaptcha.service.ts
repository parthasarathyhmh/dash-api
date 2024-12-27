import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class RecaptchaService {
  private readonly secretKey = process.env.RECAPTCHA_V3_SERVER_SECRET_KEY;

  async verifyToken(token: string): Promise<boolean> {
    const url = `https://www.google.com/recaptcha/api/siteverify`;
    const params = new URLSearchParams();
    params.append('secret', this.secretKey);
    params.append('response', token);

    try {
      const response = await axios.post(url, params);
      const { success, score } = response.data;

      // Check if the verification was successful and if the score is above a certain threshold (e.g., 0.5)
      return success && score > 0.5;
    } catch (error) {
      console.error('Error verifying recaptcha:', error);
      return false;
    }
  }
}

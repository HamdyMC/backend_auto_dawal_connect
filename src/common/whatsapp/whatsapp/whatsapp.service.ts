// // src/common/whatsapp/whatsapp.service.ts
// import {
//   Injectable,
//   InternalServerErrorException,
//   Logger,
// } from '@nestjs/common';
// import { ConfigService } from '@nestjs/config';
// import axios from 'axios';

// @Injectable()
// export class WhatsappService {
//   private readonly logger = new Logger(WhatsappService.name);
//   private instanceId: string;
//   private token: string;
//   private apiUrl: string;

//   constructor(private configService: ConfigService) {
//     this.instanceId = this.configService.get<string>('ULTRAMSG_INSTANCE_ID');
//     this.token = this.configService.get<string>('ULTRAMSG_TOKEN');

//     if (!this.instanceId || !this.token) {
//       this.logger.error(
//         'ULTRAMSG_INSTANCE_ID or ULTRAMSG_TOKEN not found in environment variables.',
//       );
//       // En production, il serait judicieux de lancer une exception ou de gérer cette erreur de manière robuste.
//       // Pour le développement, on peut simplement logger.
//     }
//     // L'URL de l'API Ultramsg pour envoyer des messages
//     this.apiUrl = `https://api.ultramsg.com/${this.instanceId}/chats/sendMessage`;
//   }

//   /**
//    * Envoie un code OTP par WhatsApp au numéro spécifié.
//    * @param phoneNumber Le numéro de téléphone du destinataire (format international, ex: +221771234567).
//    * @param otpCode Le code OTP à envoyer.
//    * @returns True si l'envoi est réussi, false sinon.
//    * @throws InternalServerErrorException si l'envoi échoue.
//    */
//   async sendOtp(phoneNumber: string, otpCode: string): Promise<boolean> {
//     const message = `Votre code de vérification pour MonProjetAuto est : ${otpCode}. Ce code expire dans 5 minutes.`;

//     try {
//       const response = await axios.post(
//         this.apiUrl,
//         new URLSearchParams({
//           // Utilise URLSearchParams pour formater les données comme x-www-form-urlencoded
//           token: this.token,
//           to: phoneNumber,
//           body: message,
//         }).toString(),
//         {
//           headers: {
//             'Content-Type': 'application/x-www-form-urlencoded',
//           },
//         },
//       );

//       // Vérifier la réponse de l'API Ultramsg
//       if (response.data && response.data.sent === 'true') {
//         this.logger.log(`OTP sent to ${phoneNumber} successfully.`);
//         return true;
//       } else {
//         this.logger.error(
//           `Failed to send OTP to ${phoneNumber}: ${JSON.stringify(response.data)}`,
//         );
//         return false;
//       }
//     } catch (error) {
//       this.logger.error(
//         `Error sending OTP to ${phoneNumber}: ${error.message}`,
//       );
//       if (axios.isAxiosError(error) && error.response) {
//         this.logger.error(
//           `Ultramsg API Error Response: ${JSON.stringify(error.response.data)}`,
//         );
//       }
//       throw new InternalServerErrorException(
//         "Échec de l'envoi du code de vérification. Veuillez réessayer.",
//       );
//     }
//   }

//   /**
//    * Envoie un message WhatsApp générique au numéro spécifié.
//    * @param phoneNumber Le numéro de téléphone du destinataire.
//    * @param message Le corps du message.
//    * @returns True si l'envoi est réussi, false sinon.
//    * @throws InternalServerErrorException si l'envoi échoue.
//    */
//   async sendWhatsAppMessage(
//     phoneNumber: string,
//     message: string,
//   ): Promise<boolean> {
//     try {
//       const response = await axios.post(
//         this.apiUrl,
//         new URLSearchParams({
//           token: this.token,
//           to: phoneNumber,
//           body: message,
//         }).toString(),
//         {
//           headers: {
//             'Content-Type': 'application/x-www-form-urlencoded',
//           },
//         },
//       );

//       if (response.data && response.data.sent === 'true') {
//         this.logger.log(`Message sent to ${phoneNumber} successfully.`);
//         return true;
//       } else {
//         this.logger.error(
//           `Failed to send message to ${phoneNumber}: ${JSON.stringify(response.data)}`,
//         );
//         return false;
//       }
//     } catch (error) {
//       this.logger.error(
//         `Error sending message to ${phoneNumber}: ${error.message}`,
//       );
//       if (axios.isAxiosError(error) && error.response) {
//         this.logger.error(
//           `Ultramsg API Error Response: ${JSON.stringify(error.response.data)}`,
//         );
//       }
//       throw new InternalServerErrorException(
//         "Échec de l'envoi du message WhatsApp.",
//       );
//     }
//   }
// }

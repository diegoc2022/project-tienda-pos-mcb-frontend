import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import Environment from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private URL?: string;
  private API?: string
  private API2?: string

  constructor(private http: HttpClient) {
    this.URL = Environment.endpoint;
    this.API = 'auth/login';
    this.API2 = 'ip-config';
  }

  funcRetornaUsuario(user: any, passw: any): Observable<any> {
    return this.http.post<any>(`${this.URL}/${this.API}`, {
      "user": user,
      "clave": passw
    },
      {
        withCredentials: true,
        headers: {
          'Content-Type': 'application/json',
        },
      })
  }

  funct_retorna_ip_s(): Promise<string[]> {
    return new Promise((resolve, reject) => {
      const ips: string[] = [];
      const RTCPeerConnection = (window as any).RTCPeerConnection || (window as any).mozRTCPeerConnection || (window as any).webkitRTCPeerConnection;

      if (!RTCPeerConnection) {
        reject('WebRTC no es compatible con este navegador');
        return;
      }

      const pc = new RTCPeerConnection({ iceServers: [] });
      pc.createDataChannel(''); // obligamos a generar ICE candidates
      pc.createOffer().then((offer: RTCSessionDescriptionInit) => pc.setLocalDescription(offer));
      pc.onicecandidate = (ice: any) => {
        if (!ice || !ice.candidate) {
          pc.close();
          resolve(ips);
          return;
        }

        const ipRegex = /([0-9]{1,3}(\.[0-9]{1,3}){3})/;
        const result = ipRegex.exec(ice.candidate.candidate);

        if (result && result[1] && !ips.includes(result[1])) {
          ips.push(result[1]);
        }
      };
    });
  }

  funct_registra_ip_s(data: any): Observable<any> {
    return this.http.post<any>(`${this.URL}/${this.API2}`, {
      "ip": data
    })
  }

}

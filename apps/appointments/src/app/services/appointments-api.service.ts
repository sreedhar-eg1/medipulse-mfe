import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";

import { map, Observable } from "rxjs";

import { BookSlotRequest, DoctorSlot } from "../models/appointment.model";

@Injectable({
  providedIn: "root",
})
export class AppointmentsApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = "/api/appointments/slots";

  public searchSlots(
    query: string,
    specialty: string,
  ): Observable<DoctorSlot[]> {
    const normalizedQuery = query.toLowerCase().trim();
    const normalizedSpecialty = specialty.toLowerCase().trim();

    return this.http.get<readonly DoctorSlot[]>(this.baseUrl).pipe(
      map((slots) =>
        slots.filter((slot) => {
          const matchesQuery =
            !normalizedQuery ||
            slot.doctorName.toLowerCase().includes(normalizedQuery) ||
            slot.specialty.toLowerCase().includes(normalizedQuery);

          const matchesSpecialty =
            !normalizedSpecialty ||
            normalizedSpecialty === "all" ||
            slot.specialty.toLowerCase() === normalizedQuery;

          return matchesQuery && matchesSpecialty;
        }),
      ),
    );
  }

  public bookSlot(
    slotId: number,
    payload: BookSlotRequest,
  ): Observable<DoctorSlot> {
    return this.http.post<DoctorSlot>(
      `${this.baseUrl}/${slotId}/book`,
      payload,
    );
  }
}

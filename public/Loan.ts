import { escapeHtml } from "./Tool.js";

export default class Loan {
  firstName: string;
  lentAt: string;
  returnedAt: string | null;

  constructor(firstName: string, lentAt: string, returnedAt: string | null) {
    this.firstName = firstName;
    this.lentAt = lentAt;
    this.returnedAt = returnedAt;
  }

  renderHtmlString(): string {
    return `
      <tr>
        <td>${escapeHtml(this.firstName)}</td>
        <td>${(this.lentAt)}</td>
        <td>${this.returnedAt ?? "Still lent out"}</td>
      </tr>`;
  }
}
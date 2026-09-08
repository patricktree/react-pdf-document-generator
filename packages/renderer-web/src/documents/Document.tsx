import { css } from "@linaria/core";
import dayjs from "dayjs";
import type React from "react";

import { formatter } from "#pkg/formatter";

const invoiceData = {
  year: 2021,
  nr: 1,
  location: "invoice-location",
  date: dayjs(),
  supplier: {
    name: "supplier-name",
    street: "supplier-street",
    zipCode: "supplier-zipcode",
    city: "supplier-city",
    uid: "supplier-uid",
    iban: "DE00 1111 0000 1111 0000 11",
    bic: "NTSBDEB1XXX",
  },
  recipient: {
    name: "recipient-name",
    street: "recipient-street",
    zipCode: "recipient-zipcode",
    city: "recipient-city",
    uid: "recipient-uid",
  },
  items: [
    {
      description: (
        <>
          <span>Full Stack Development</span>
          <br />
          <br />
          <span>Leistungszeitraum:</span>
          <br />
          <span>Jänner 2021</span>
        </>
      ),
      price: 10,
      amount: 120,
    },
  ],
};

export const Document: React.FC = () => {
  let nettoSum = 0;
  for (const item of invoiceData.items) {
    nettoSum += item.amount * item.price;
  }
  const ust = nettoSum * 0.2;
  const bruttoSum = nettoSum + ust;

  return (
    <>
      <div className={headerClassName}>
        <div className={supplierRegionClassName}>
          <span>{invoiceData.supplier.name}</span>
          <br />
          <span>{invoiceData.supplier.street}</span>
          <br />
          <span>
            {invoiceData.supplier.zipCode} {invoiceData.supplier.city}
          </span>
          <br />
          <span>UID: {invoiceData.supplier.uid}</span>
        </div>
      </div>

      <hr className={dividerClassName} />

      <div className={recipientRegionClassName}>
        <span>{invoiceData.recipient.name}</span>
        <br />
        <span>{invoiceData.recipient.street}</span>
        <br />
        <span>
          {invoiceData.recipient.zipCode} {invoiceData.recipient.city}
        </span>
        <br />
        <span>UID: {invoiceData.recipient.uid}</span>
        <br />
      </div>

      <div className={invoiceHeadingClassName}>
        <span>
          Rechnung Nr. {invoiceData.year}-{`${invoiceData.nr}`.padStart(2, "0")}
        </span>

        <span>
          {invoiceData.location}, am {dayjs().format("D. MMMM YYYY")}
        </span>
      </div>

      <div className={invoiceRecordsContainerClassName}>
        <table className={invoiceRecordsTableClassName}>
          <thead>
            <tr data-invoice-row="item">
              <th className={invoiceRecordsTdClassName}>Pos.</th>
              <th className={invoiceRecordsTdClassName}>Beschreibung</th>
              <th className={invoiceRecordsTdClassName}>Preis</th>
              <th className={invoiceRecordsTdClassName}>Menge</th>
              <th className={invoiceRecordsTdClassName}>Betrag</th>
            </tr>
          </thead>

          <tbody>
            {invoiceData.items.map((item, idx) => (
              <tr data-invoice-row="item" key={idx}>
                <td className={invoiceRecordsTdClassName}>{idx + 1}</td>
                <td className={invoiceRecordsTdClassName}>{item.description}</td>
                <td className={invoiceRecordsTdClassName}>
                  {formatter.number(item.price, {
                    format: "currency",
                    countOfDecimals: 0,
                  })}
                </td>
                <td className={invoiceRecordsTdClassName}>
                  {formatter.number(item.amount, { countOfDecimals: 2 })}
                </td>
                <td className={invoiceRecordsTdClassName}>
                  {formatter.number(item.price * item.amount, {
                    format: "currency",
                  })}
                </td>
              </tr>
            ))}

            <tr data-invoice-row="subtotal">
              <td className={invoiceRecordsTdClassName} colSpan={2} aria-hidden="true" />
              <td className={invoiceRecordsTdClassName} colSpan={2}>
                Netto
              </td>
              <td className={invoiceRecordsTdClassName} colSpan={1}>
                {formatter.number(nettoSum, { format: "currency" })}
              </td>
            </tr>

            <tr data-invoice-row="subtotal">
              <td className={invoiceRecordsTdClassName} colSpan={2} aria-hidden="true" />
              <td className={invoiceRecordsTdClassName} colSpan={2}>
                20% USt.
              </td>
              <td className={invoiceRecordsTdClassName} colSpan={1}>
                {formatter.number(ust, { format: "currency" })}
              </td>
            </tr>

            <tr data-invoice-row="total">
              <td className={invoiceRecordsTdClassName} colSpan={2} aria-hidden="true" />
              <td className={invoiceRecordsTdClassName} colSpan={2}>
                Endsumme inkl. USt.
              </td>
              <td className={invoiceRecordsTdClassName} colSpan={1}>
                {formatter.number(bruttoSum, { format: "currency" })}
              </td>
            </tr>
          </tbody>
        </table>

        <div className={paymentDetailsClassName}>
          <span>IBAN: {invoiceData.supplier.iban}</span>
          <br />
          <span>BIC: {invoiceData.supplier.bic}</span>
          <br />
          <span>Zahlungsziel: 30 Tage nach Rechnungserhalt</span>
          <br />
        </div>

        <div className={greetingSectionClassName}>
          <div>Mit freundlichen Grüßen,</div>

          <div>{invoiceData.supplier.name}</div>
        </div>
      </div>

      <div className={spacerXsClassName} />
      <hr className={dividerClassName} />

      <div className={spacerXsClassName} />
      <div>Anhang: Bestätigung des Kunden</div>
    </>
  );
};

const dividerClassName = css`
  width: 100%;
  margin-top: 8px;
  margin-bottom: 8px;
`;

const spacerXsClassName = css`
  margin-top: var(--spacing-xs);
`;

const headerClassName = css`
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  text-align: right;
`;

const supplierRegionClassName = css`
  text-align: right;
`;

const recipientRegionClassName = css`
  margin-top: var(--spacing-sm);
`;

const invoiceHeadingClassName = css`
  margin-top: var(--spacing-sm);
  display: flex;
  justify-content: space-between;

  & > *:nth-of-type(1) {
    font-weight: bold;
  }
`;

const invoiceRecordsContainerClassName = css`
  margin-top: var(--spacing-xs);
`;

const invoiceRecordsTableClassName = css`
  width: 100%;
`;

const invoiceRecordsTdClassName = css`
  [data-invoice-row] > &:last-of-type {
    text-align: right;
  }

  [data-invoice-row="subtotal"] > & {
    border: 0;
  }

  [data-invoice-row="subtotal"] > &:nth-of-type(2),
  [data-invoice-row="subtotal"] > &:nth-of-type(3) {
    text-align: right;
  }

  [data-invoice-row="total"] > &:nth-of-type(1) {
    border: 0;
  }
  [data-invoice-row="total"] > &:nth-of-type(2),
  [data-invoice-row="total"] > &:nth-of-type(3) {
    border-bottom-width: 0;
    border-left-width: 0;
    border-right-width: 0;
    border-top-width: 1px;
    text-align: right;
  }
`;

const paymentDetailsClassName = css`
  margin-top: var(--spacing-xs);
`;

const greetingSectionClassName = css`
  & > div:nth-of-type(1) {
    margin-top: var(--spacing-sm);
  }
  & > div:nth-of-type(2) {
    margin-top: var(--spacing-sm);
  }
`;

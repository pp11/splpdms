using PDMS.Common;
using PDMS.Models;
using System;
using System.Data;
using System.Globalization;
using System.Linq;

namespace PDMS.Areas.QA.DAO
{
    public class QARptDAO
    {
        private readonly DbHelper _dh = new DbHelper();

        public object GetProjectList(string FromDate, string ToDate, string companyCode, string companyUnitCode)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
                DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
                toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
                //int intItemTypeCode = Convert.ToInt32(itemTypeCode);
                if (String.IsNullOrEmpty(companyCode) && String.IsNullOrEmpty(companyUnitCode))
                {
                    var proposalList = (from ql in db.QALogBookEntries
                                        join vp in db.VW_ProductInfo on ql.ProjectNo equals vp.ProjectNo
                                        where
                                              //ql.ItemTypeCode == intItemTypeCode &&
                                              (ql.RequisitionDate >= fromDate && ql.RequisitionDate <= toDate)
                                        //orderby vr.ProjectNo descending
                                        select new
                                        {
                                            ql.ProjectNo,
                                            vp.TherapeuticName,
                                            vp.GenericStrength,
                                            vp.DosageName,
                                            vp.Department
                                            //ql.RequisitionNo
                                        }).Distinct().ToList();

                    return proposalList;
                }
                else if (String.IsNullOrEmpty(companyUnitCode))
                {
                    var proposalList = (from ql in db.QALogBookEntries
                                        join vp in db.VW_ProductInfo on ql.ProjectNo equals vp.ProjectNo
                                        join pa in db.ProjectApprovalMsts on ql.ProjectNo equals pa.ProjectNo
                                        where
                                            //ql.ItemTypeCode == intItemTypeCode &&
                                            (ql.RequisitionDate >= fromDate && ql.RequisitionDate <= toDate)
                                            && pa.CompanyCode == companyCode
                                        //orderby vr.ProjectNo descending
                                        select new
                                        {
                                            ql.ProjectNo,
                                            vp.TherapeuticName,
                                            vp.GenericStrength,
                                            vp.DosageName,
                                            vp.Department
                                            //ql.RequisitionNo
                                        }).Distinct().ToList();
                    return proposalList;
                }
                else
                {
                    var proposalList = (from ql in db.QALogBookEntries
                                        join vp in db.VW_ProductInfo on ql.ProjectNo equals vp.ProjectNo
                                        join pa in db.ProjectApprovalMsts on ql.ProjectNo equals pa.ProjectNo
                                        where
                                            //ql.ItemTypeCode == intItemTypeCode &&
                                            (ql.RequisitionDate >= fromDate && ql.RequisitionDate <= toDate)
                                            && pa.CompanyCode == companyCode && pa.CompUnitCode == companyUnitCode
                                        //orderby vr.ProjectNo descending
                                        select new
                                        {
                                            ql.ProjectNo,
                                            vp.TherapeuticName,
                                            vp.GenericStrength,
                                            vp.DosageName,
                                            vp.Department
                                            //ql.RequisitionNo
                                        }).Distinct().ToList();
                    return proposalList;
                }
            }
        }

        public DataTable GetQALogbookList(string reportData, string itemTypeCode, string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            toDate = toDate.AddHours(23).AddMinutes(59);

            //int intItemTypeCode = Convert.ToInt32(itemTypeCode);

            string qry = " SELECT vrq.ProjectNo,vrq.GenericStrength,vrq.DosageName,vrq.TherapeuticName,vrq.LogBookNo,vrq.EntryDate,vrq.RequisitionNo,vrq.RequisitionDate,"
                         + "  vrq.PoNo,vrq.PoDate,vrq.ItemTypeName,vrq.ItemName,vrq.BatchNo,vrq.MfgDate,vrq.ExpireDate,vrq.QAControlNo,vrq.ManufacturerName,"
                         + " vrq.SupplierName,vrq.LocalAgentName,vrq.ReceiveQty,vrq.Remarks,vrq.CompanyCode,vrq.CompUnitCode,co.CompanyName,cu.CompUnitName,vrq.Result "
                         //+ "AS VP on VR.ProjectNo = VP.ProjectNo WHERE VR.ProjectNo = '" + reportData + "' AND VR.ItemTypeCode = " + intItemTypeCode;
                         + "  FROM VW_RPT_QALogBook vrq, CompanyInfo co,CompUnitInfo cu WHERE vrq.CompanyCode = co.CompanyCode AND vrq.CompUnitCode = cu.CompUnitCode "
                         + " AND  vrq.RequisitionDate BETWEEN '" + fromDate + "' AND '" + toDate + "'";
            if (!string.IsNullOrEmpty(CompanyCode) && string.IsNullOrEmpty(CompanyUnitCode))
            {
                qry += " AND vrq.CompanyCode = '" + CompanyCode + "'";
            }
            else if (!string.IsNullOrEmpty(CompanyCode) && !string.IsNullOrEmpty(CompanyUnitCode))
            {
                qry += " AND vrq.CompanyCode = '" + CompanyCode + "' and vrq.CompUnitCode='" + CompanyUnitCode + "'";
            }
            if (!string.IsNullOrEmpty(reportData) && reportData != "ALL")
            {
                qry += " AND vrq.ProjectNo= '" + reportData + "'";
            }

            //string qry = "Select * from VW_RequisitionDetails AS VR INNER JOIN VW_ProductInfo AS VP on VR.ProjectNo = VP.ProjectNo WHERE ProjectNo = '" + reportData + "' AND ItemTypeCode = " + intItemTypeCode;
            DataTable productBriefList = _dh.GetDataTable(qry);
            return productBriefList;
        }
    }
}
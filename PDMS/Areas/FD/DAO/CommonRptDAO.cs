using PDMS.Common;
using PDMS.Models;
using System;
using System.Data;
using System.Globalization;
using System.Linq;

namespace PDMS.Areas.FD.DAO
{
    public class CommonRptDAO
    {
        private readonly DbHelper _dh = new DbHelper();

        public object GetRequisitionProjectList(string itemTypeCode, string FromDate, string ToDate, string Department)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
                DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);

                toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
                if (String.IsNullOrEmpty(itemTypeCode))
                {
                    var proposalListWithoutItem = (from vr in db.VW_RequisitionDetails
                                                   join vp in db.VW_ProductInfo on vr.ProjectNo equals vp.ProjectNo
                                                   where
                                                         //vr.ItemTypeCode == intItemTypeCode &&
                                                         (vr.RequisitionDate >= fromDate && vr.RequisitionDate <= toDate) &&  vp.Department == Department
                                                   orderby vr.ProjectNo descending
                                                   select new
                                                   {
                                                       vr.ProjectNo,
                                                       vp.TherapeuticName,
                                                       vp.GenericStrength,
                                                       vp.DosageName,
                                                       vp.Department
                                                   }).Distinct().ToList();
                    return proposalListWithoutItem;
                }
                else
                {
                    int intItemTypeCode = Convert.ToInt32(itemTypeCode);
                    var proposalList = (from vr in db.VW_RequisitionDetails
                                        join vp in db.VW_ProductInfo on vr.ProjectNo equals vp.ProjectNo
                                        where vr.ItemTypeCode == intItemTypeCode
                                              &&
                                              vp.Department == Department
                                              &&
                                              (vr.RequisitionDate >= fromDate && vr.RequisitionDate <= toDate)
                                        orderby vr.ProjectNo descending
                                        select new
                                        {
                                            vr.ProjectNo,
                                            vp.TherapeuticName,
                                            vp.GenericStrength,
                                            vp.DosageName,
                                            vp.Department
                                        }).Distinct().ToList();
                    return proposalList;
                }
            }
        }

        public DataTable GetRequisitionList(string reportData, string itemTypeCode, string FromDate, string ToDate)
        {
            DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            toDate = toDate.AddHours(23).AddMinutes(59);

            int intItemTypeCode = Convert.ToInt32(itemTypeCode);
            string qry = "Select  VR.ProjectNo, RequisitionNo, RequisitionDate, CompanyCode, ReqType, CompanyName, CompSectionCode, DepartmentCode, DepartmentName, RaisedBy"
                         + " , ItemTypeCode, ItemTypeName , ItemName, Specification, RequisitionQty, UnitMeasure , NoOfBactch, QtyPerBatch, SapPrNo, ProdRemarks, Remarks"
                         + " , SapPrDate,GenericStrength,DosageName,TherapeuticName from VW_RequisitionDetails AS VR INNER JOIN VW_ProductInfo "
                         //+ "AS VP on VR.ProjectNo = VP.ProjectNo WHERE VR.ProjectNo = '" + reportData + "' AND VR.ItemTypeCode = " + intItemTypeCode;
                         + " AS VP on VR.ProjectNo = VP.ProjectNo WHERE VR.ItemTypeCode = " + intItemTypeCode;

            if (reportData == "ALL")
            {
                qry = qry + " AND vr.RequisitionDate BETWEEN '" + fromDate + "' AND '" + toDate + "' ";
            }
            else
            {
                qry = qry + " AND vr.RequisitionDate BETWEEN '" + fromDate + "'  AND '" + toDate + "' AND VR.ProjectNo = '" + reportData + "'";
            }
            //string qry = "Select * from VW_RequisitionDetails AS VR INNER JOIN VW_ProductInfo AS VP on VR.ProjectNo = VP.ProjectNo WHERE ProjectNo = '" + reportData + "' AND ItemTypeCode = " + intItemTypeCode;
            DataTable productBriefList = _dh.GetDataTable(qry);
            return productBriefList;
        }
    }
}
using PDMS.Models;
using System;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class PurchaseReuisitionReceiveDAO
    {
        public object GetProjectListForPurchaseRequisitionReceive()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var allProject = (from pm in db.PoMsts
                                  join pd in db.PoDtls on pm.PoMstID equals pd.PoMstID
                                  join vp in db.VW_ProductInfo on pm.ProjectNo equals vp.ProjectNo
                                  join vr in db.VW_RequisitionDetails on pm.RequisitionNo equals vr.RequisitionNo
                                  select new
                                  {
                                      pm.ProjectNo,
                                      vp.GenericStrength,
                                      vp.DosageName,
                                      vr.RequisitionNo,
                                      vr.RequisitionDate,
                                      vp.Department
                                  }).Distinct().ToList();
                //var allProject = (from pm in db.PoMsts
                //                  join pd in db.PoDtls on pm.PoMstID equals pd.PoMstID
                //                  join vp in db.VW_ProductProposal on pm.ProjectNo equals vp.ProjectNo
                //                  //join vr in db.VW_RequisitionDetails on pm.RequisitionNo equals vr.RequisitionNo
                //                  //                     where !(from pm in db.PoMsts
                //                  //                          where pm.ManufacturerName == cd.ManufacturerName
                //                  //&& pm.LocalAgentName == cd.LocalAgentName && pm.SupplierName == cd.SupplierName
                //                  //                          select pm.FinalizeNo).Contains(am.FinalizeNo)
                //                  select new
                //                  {
                //                      pm.ProjectNo,
                //                      vp.GenericStrength,
                //                      vp.DosageName
                //                      //vr.RequisitionNo,
                //                      //vr.RequisitionDate,
                //                      //vr.DepartmentName,
                //                      //pm.FinalizeNo,
                //                      //pm.FinalizeDate,
                //                      //pm.PoNo,
                //                      //pm.PoDate,
                //                      //pm.ManufacturerName,
                //                      //pm.SupplierName,
                //                      //pm.LocalAgentName,
                //                      //pm.CountryOfOrigin,
                //                      //pm.ProcurementType,
                //                      //pm.SCMShareDate,
                //                      //pm.PaymentMode,
                //                      //pm.Remarks
                //                  }).Distinct().ToList();
                return allProject;
            }
        }

        public object GetPOInfoByRequisitionNo(string requisitionNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var allProject = (from pm in db.PoMsts
                                  join pd in db.PoDtls on pm.PoMstID equals pd.PoMstID
                                  join vr in db.VW_RequisitionDetails on pm.RequisitionNo equals vr.RequisitionNo
                                  join q in db.QALogBookEntries on pm.PoNo equals q.PoNo into qaLogBook
                                  from q in qaLogBook.DefaultIfEmpty()
                                  where pm.RequisitionNo == requisitionNo

                                  select new
                                  {
                                      pd.ItemTypeCode,
                                      pd.ItemName,
                                      vr.ItemTypeName,
                                      vr.Specification,
                                      pd.UnitMeasure,
                                      pd.UnitPrice,
                                      pd.MOQ,
                                      pd.Qty,
                                      pd.NoOfBatch,
                                      pd.QtyPerBatch,
                                      pd.SapPrNo,
                                      pd.SapPrDate,
                                      pd.SapPoNo,
                                      pd.SapPoDate,
                                      pd.TentativeDeliveryDate,
                                      q.QAControlNo,
                                      pd.Remarks
                                  }).Distinct().ToList();
                return allProject;
            }
        }
    }
}
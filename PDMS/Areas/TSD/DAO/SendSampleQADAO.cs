using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.TSD.DAO
{
    public class SendSampleQADAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        
        public object GetProjectListForSendSampleQA()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProject = (//from pm in db.PoMsts
                                  //join pd in db.PoDtls on pm.PoMstID equals pd.PoMstID
                                  from pm in db.TSDQuotationMsts
                                  join pd in db.TSDQuotationDtls on pm.QuotationMstID equals pd.QuotationMstID
                                  join vp in db.VW_ProductProposal on pm.ProjectNo equals vp.ProjectNo
                                  join r in db.EmpProjectMappings on pm.ProjectNo equals r.ProjectNo
                                  where !(from si in db.TSDSampleSendInfoes where si.ItemTypeCode == pm.ItemTypeCode && si.ItemName == pm.ItemName && si.RequisitionNo == pm.RequisitionNo && si.ManufacturerName == pd.ManufacturerName && si.LocalAgentName == pd.LocalAgentName && si.SupplierName == pd.SupplierName select si.RequisitionNo).Contains(pm.RequisitionNo)
                                        && r.EmployeeID == empId
                                  select new
                                  {
                                      pm.ProjectNo,
                                      vp.GenericStrength,
                                      vp.DosageName,
                                      vp.Department,
                                      //pm.PoNo,
                                      //pm.PoDate,
                                      pm.RequisitionNo,
                                      pm.RequisitionDate
                                  }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return allProject;
            }
        }

        public object GetItemInfoByPoNo(string poNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var allProject = (//from pm in db.PoMsts
                                  //join pd in db.PoDtls on pm.PoMstID equals pd.PoMstID
                                  from pm in db.TSDQuotationMsts
                                  join pd in db.TSDQuotationDtls on pm.QuotationMstID equals pd.QuotationMstID
                                  join it in db.ItemTypeInfoes on pm.ItemTypeCode equals it.ItemTypeCode
                                  where pm.ProjectNo == poNo 
                                  //join vr in db.VW_RequisitionDetails on pm.RequisitionNo equals vr.RequisitionNo
                                  //where pm.PoNo == poNo && pd.ItemTypeCode == vr.ItemTypeCode && pd.ItemName == vr.ItemName
                                        && !(from si in db.TSDSampleSendInfoes where si.ItemTypeCode == pm.ItemTypeCode && si.ItemName == pm.ItemName && si.RequisitionNo == pm.RequisitionNo && si.ManufacturerName == pd.ManufacturerName && si.LocalAgentName == pd.LocalAgentName && si.SupplierName == pd.SupplierName select si.RequisitionNo).Contains(pm.RequisitionNo)
                                  select new
                                  {
                                      pm.ItemTypeCode,
                                      it.ItemTypeName,
                                      pm.ItemName,
                                      //pm.Specification,
                                      pd.ManufacturerName,
                                      pd.SupplierName,
                                      pd.LocalAgentName,
                                      //pd.CountryOfOrigin
                                  }).Distinct().ToList();
                return allProject;
            }
        }

        public bool InsertOrUpdateSendSampleQA(TSDSampleSendInfo mst, string formName, string deptName)
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    if (mst.SampleSendID == 0)
                    {
                        IUMode = "I";
                        mst.SampleSendDate = DateTime.Now;
                        db.TSDSampleSendInfoes.Add(mst);
                        db.SaveChanges();
                        MaxID = mst.SampleSendID.ToString();
                        _adt.InsertAudit("frmSendSampleQA", "TSDSampleSendInfoes", IUMode, mst.ProjectNo, mst.SampleSendID);

                        // Start Activity Status Info
                        var minDate = db.TSDSampleSendInfoes.Where(x => x.ProjectNo == mst.ProjectNo).Min(s => s.SampleSendDate);
                        var maxDate = db.TSDSampleSendInfoes.Where(x => x.ProjectNo == mst.ProjectNo).Max(s => s.SampleSendDate);

                        int sendToQAStatus = (from a in db.TSDSampleSendInfoes
                                              where a.ProjectNo == mst.ProjectNo
                                              select a.SampleSendID).Count();

                        var poStatus = (from a in db.PoMsts
                                        join b in db.PoDtls on a.PoMstID equals b.PoMstID
                                        where a.ProjectNo == mst.ProjectNo
                                        select b.PoDtlID).Count();

                        _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, minDate, maxDate, poStatus + " Item(s) purchase order complete, " + sendToQAStatus + "  Item(s) send to QA", empId.ToString(), mst.SampleSendID);
                        //End Activity Status Info
                    }
                    else
                    {
                        IUMode = "U";

                        db.TSDSampleSendInfoes.Attach(mst);

                        var entry = db.Entry(mst);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.ProjectNo).IsModified = false;
                        //entry.Property(e => e.PoNo).IsModified = false;
                        entry.Property(e => e.ItemTypeCode).IsModified = false;
                        entry.Property(e => e.ItemName).IsModified = false;
                        //entry.Property(e => e.PoNo).IsModified = true;
                        entry.Property(e => e.SampleSendDate).IsModified = false;
                        entry.Property(e => e.ReceiveFromVendorDate).IsModified = true;

                        db.SaveChanges();

                        MaxID = mst.SampleSendID.ToString();
                        _adt.InsertAudit("frmSendSampleQA", "TSDSampleSendInfoes", IUMode, mst.ProjectNo, mst.SampleSendID);
                    }
                    return true;
                }
                catch (Exception ex)
                {
                    ex.ToString();
                    return false;
                }
            }
        }

        public object GetSendSampleQAList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProject = (from si in db.TSDSampleSendInfoes
                                  join pm in db.TSDQuotationMsts on si.RequisitionNo equals pm.RequisitionNo
                                  join vp in db.VW_ProductInfo on si.ProjectNo equals vp.ProjectNo
                                  join it in db.ItemTypeInfoes on si.ItemTypeCode equals it.ItemTypeCode 
                                  //join vr in db.VW_RequisitionDetails on si.RequisitionNo equals vr.RequisitionNo
                                  join r in db.EmpProjectMappings on si.ProjectNo equals r.ProjectNo
                                  where si.ItemTypeCode == pm.ItemTypeCode && si.ItemName == pm.ItemName
                                                                            && r.EmployeeID == empId
                                  select new
                                  {
                                      si.ProjectNo,
                                      vp.GenericStrength,
                                      vp.DosageName,
                                      vp.Department,
                                      //si.PoNo,
                                      //pm.PoDate,
                                      si.RequisitionNo,
                                      pm.RequisitionDate,
                                      si.SampleSendID,
                                      si.SampleSendDate,
                                      si.ItemTypeCode,
                                      it.ItemTypeName,
                                      si.ItemName,
                                      //vr.Specification,
                                      si.ManufacturerName,
                                      si.SupplierName,
                                      si.LocalAgentName,
                                      //si.CountryOfOrigin,
                                      si.ReceiveFromVendorDate,
                                      si.Remarks
                                  }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return allProject;
            }
        }

        public object GetProjectForReport()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var list = (from vp in db.VW_ProductInfo
                            join u in db.TSDSampleSendInfoes on vp.ProjectNo equals u.ProjectNo
                            join pa in db.ProjectApprovalMsts on vp.ProjectNo equals pa.ProjectNo
                            join e in db.EmpProjectMappings on u.ProjectNo equals e.ProjectNo
                            join co in db.CompanyInfoes on pa.CompanyCode equals co.CompanyCode
                            join cu in db.CompUnitInfoes on pa.CompUnitCode equals cu.CompUnitCode
                            where e.EmployeeID == empId
                            select new
                            {
                                vp.ProjectNo,
                                vp.GenericStrength,
                                vp.DosageName,
                                vp.TherapeuticName,
                                vp.Department,
                                co.CompanyName,
                                cu.CompUnitName
                            }).Distinct().ToList();

                return list;
            }
        }

        public object ReqWiseSampaleSendDetailsReport(string projNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var pList = (from vr in db.VW_ReqWiseSendSapmpleDetails
                             where vr.ProjectNo == projNo
                             select new
                             {
                                 vr.SampleSendID,
                                 vr.SampleSendDate,
                                 vr.ProjectNo,
                                 vr.ItemName,
                                 vr.RequisitionNo,
                                 vr.PoNo,
                                 vr.ItemTypeCode,
                                 vr.ItemTypeName,
                                 vr.SupplierName,
                                 vr.ManufacturerName,
                                 vr.LocalAgentName,
                                 vr.CountryOfOrigin,
                                 vr.ReceiveFromVendorDate,
                                 vr.Remarks,
                                 vr.GenericStrength,
                                 vr.TherapeuticName,
                                 vr.DosageName,
                                 vr.CompanyName,
                                 vr.CompUnitName
                             }).Distinct().ToList().OrderBy(x => x.ProjectNo);

                return pList;
            }
        }
    }
}
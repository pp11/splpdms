using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class PoPvBatchDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();


        public object GetProjectList()
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            using (PDMSEntities db = new PDMSEntities())
            {
                var AllProjectList = (from pa in db.VW_ProductInfo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where (from c in db.FDPdrPrepares select c.ProjectNo).Contains(pa.ProjectNo)
                                      && r.EmployeeID == empId
                                      orderby pa.ProjectNo descending
                                      select new
                                      {
                                          pa.ProjectNo,
                                          pa.ApprovalDate,
                                          pa.GenericStrength,
                                          pa.DosageForm,
                                          pa.DosageName,
                                          pa.Department,
                                          pa.TherapeuticName
                                      }
                    ).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return AllProjectList;
            }
        }

        public bool InsertPoPvBatch(PoPvBatchDetail poPvBatchDetail, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (poPvBatchDetail != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        poPvBatchDetail.PreparedBy = empID;
                        obj.PoPvBatchDetails.Add(poPvBatchDetail);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = poPvBatchDetail.PoPvBatchID.ToString();

                        //adlRmGapAnalysi.AdlGapAnalysisID = Convert.ToInt32(MaxID);

                        _adt.InsertAudit("frmPoPvBatch", "PoPvBatchDetails", IUMode, poPvBatchDetail.ProjectNo, poPvBatchDetail.PoPvBatchID);

                        var minDate = obj.PoPvBatchDetails.Where(x => x.ProjectNo == poPvBatchDetail.ProjectNo).Min(s => s.RequisitionDate);
                        var maxDate = obj.PoPvBatchDetails.Where(x => x.ProjectNo == poPvBatchDetail.ProjectNo).Max(s => s.StabilityCompletionDate);

                        var enteredBy = empID;
                        string status = "";

                        var poCount = (from a in obj.PoPvBatchDetails
                                       where a.ProjectNo == poPvBatchDetail.ProjectNo
                                       && a.Type == "PO Batch"
                                       select a.ProjectNo).Count();

                        var pvCount = (from a in obj.PoPvBatchDetails
                                       where a.ProjectNo == poPvBatchDetail.ProjectNo
                                       && a.Type == "PV Batch"
                                       select a.ProjectNo).Count();

                        status = "No of PO Batch :" + poCount + ", " + "No of PV Batch :" + pvCount;

                        _adt.InsertActivityStatus(poPvBatchDetail.ProjectNo, "", formName, deptName, minDate, maxDate, status, enteredBy, poPvBatchDetail.PoPvBatchID);

                        return isTrue;
                    }
                    catch (Exception ex)
                    {
                        // the exception alone won't tell you why it failed...
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                    }
                }
            }
            return isTrue;
        }

        public bool UpdatePoPvBatch(PoPvBatchDetail poPvBatchDetail, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (poPvBatchDetail != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.PoPvBatchDetails.Attach(poPvBatchDetail);
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        poPvBatchDetail.PreparedBy = empID;
                        var entry = db.Entry(poPvBatchDetail);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.BatchNo).IsModified = true;
                        entry.Property(e => e.RequisitionDate).IsModified = true;
                        entry.Property(e => e.ReceiveDate).IsModified = true;
                        entry.Property(e => e.ReleaseDate).IsModified = true;
                        entry.Property(e => e.DocumentationDate).IsModified = true;
                        entry.Property(e => e.BatchConductionStartDate).IsModified = true;
                        entry.Property(e => e.BatchConductionEndDate).IsModified = true;
                        entry.Property(e => e.InitialQcEvaluationDate).IsModified = true;
                        entry.Property(e => e.ReportDate).IsModified = true;
                        entry.Property(e => e.BatchReleaseDate).IsModified = true;
                        entry.Property(e => e.StabilityInitiationDate).IsModified = true;
                        entry.Property(e => e.StabilityCompletionDate).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxID = poPvBatchDetail.PoPvBatchID.ToString();

                        _adt.InsertAudit("frmPoPvBatch", "PoPvBatchDetails", IUMode, poPvBatchDetail.ProjectNo, poPvBatchDetail.PoPvBatchID);

                        var minDate = db.PoPvBatchDetails.Where(x => x.ProjectNo == poPvBatchDetail.ProjectNo).Min(s => s.RequisitionDate);
                        var maxDate = db.PoPvBatchDetails.Where(x => x.ProjectNo == poPvBatchDetail.ProjectNo).Max(s => s.StabilityCompletionDate);

                        var enteredBy = empID;
                        string status = "";

                        var poCount = (from a in db.PoPvBatchDetails
                                       where a.ProjectNo == poPvBatchDetail.ProjectNo
                                       && a.Type == "PO Batch"
                                       select a.ProjectNo).Count();

                        var pvCount = (from a in db.PoPvBatchDetails
                                       where a.ProjectNo == poPvBatchDetail.ProjectNo
                                       && a.Type == "PV Batch"
                                       select a.ProjectNo).Count();

                        status = "No of PO Batch :" + poCount + ", " + "No of PV Batch :" + pvCount;

                        _adt.InsertActivityStatus(poPvBatchDetail.ProjectNo, "", formName, deptName, minDate, maxDate, status, enteredBy, poPvBatchDetail.PoPvBatchID);

                        return isTrue;
                    }
                    catch (Exception ex)
                    {
                        // the exception alone won't tell you why it failed...
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                    }
                }
            }
            return isTrue;
        }

        public object GetPoPvBatchList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var PoPvBatchList = (from a in db.PoPvBatchDetails
                                     join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                     join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                     where r.EmployeeID == empId
                                     orderby a.ProjectNo descending
                                     select new
                                     {
                                         a.PoPvBatchID,
                                         a.ProjectNo,
                                         b.GenericStrength,
                                         b.DosageForm,
                                         b.DosageName,
                                         b.Department,
                                         b.TherapeuticName,
                                         a.Type,
                                         a.BatchNo,
                                         a.RequisitionDate,
                                         a.ReceiveDate,
                                         a.ReleaseDate,
                                         a.DocumentationDate,
                                         a.BatchConductionStartDate,
                                         a.BatchConductionEndDate,
                                         a.InitialQcEvaluationDate,
                                         a.ReportDate,
                                         a.BatchReleaseDate,
                                         a.BatchReleaseDetails,
                                         a.StabilityInitiationDate,
                                         a.StabilityCompletionDate,
                                         a.PreparedBy,
                                         a.Remarks
                                     }
                        ).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return PoPvBatchList;
            }
        }
    }
}
using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    //test
    public class ApproveAnnexureDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        private string status = "";

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var list = (from a in db.ForwardAnnexures
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where !(from x in db.ApproveAnnexures select x.ProjectNo).Contains(a.ProjectNo)
                            && c.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName
                            }).Distinct().ToList();

                return list;
            }
        }

        public bool InserData(ApproveAnnexure data, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";

            //string empID = HttpContext.Current.Session["empID"].ToString();
            //string depID = HttpContext.Current.Session["DepartmentCode"].ToString();

            if (data != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                    try
                    {
                        //data.ForwardedBy = empID;
                        //data.DepartmentCode = depID;
                        obj.ApproveAnnexures.Add(data);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxID = data.AnnexrureApprovalID.ToString();
                        _adt.InsertAudit("frmApproveAnnexure", "ApproveAnnexure", IUMode, data.ProjectNo, data.AnnexrureApprovalID);

                        //if (taskCount > ganttChartTask)
                        //{
                        //    status = "Incomplete";
                        //}
                        //else
                        //{
                        //    status = "Complete";
                        //}

                        var enteredBy = empId.ToString();

                        if (data.ApprovalStatus == null)
                        {
                            if (data.ReceiveDate == null)
                            {
                                status = data.ApprovalStatus;
                            }
                            else
                            {
                                status = "Approval Process ongoing";
                            }
                        }
                        else
                        {
                            status = data.ApprovalStatus;
                        }
                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.ReceiveDate, data.ApprovalDate, status, enteredBy, data.AnnexrureApprovalID);

                        return isTrue;
                    }
                    catch (Exception ex)
                    {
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

        public bool UpdateData(ApproveAnnexure data, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (data != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                        db.ApproveAnnexures.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.ReceiveDate).IsModified = true;
                        entry.Property(e => e.ProposeToRaHead).IsModified = true;
                        entry.Property(e => e.SubmissionDate).IsModified = true;
                        entry.Property(e => e.ApprovalDate).IsModified = true;
                        entry.Property(e => e.AnnexureNo).IsModified = true;
                        entry.Property(e => e.ValidUpTo).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxID = data.AnnexrureApprovalID.ToString();
                        _adt.InsertAudit("frmApproveAnnexure", "ApproveAnnexure", IUMode, data.ProjectNo, data.AnnexrureApprovalID);
                        var enteredBy = empId.ToString();

                        if (data.ApprovalStatus == null)
                        {
                            if (data.ReceiveDate == null)
                            {
                                status = data.ApprovalStatus;
                            }
                            else
                            {
                                status = "Approval Process ongoing";
                            }
                        }
                        else
                        {
                            status = data.ApprovalStatus;
                        }
                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.ReceiveDate, data.ApprovalDate, status, enteredBy, data.AnnexrureApprovalID);

                        return isTrue;
                    }
                    catch (Exception ex)
                    {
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

        public object SearchData()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.ApproveAnnexures
                            join b in db.VW_ProductProposal on a.ProjectNo equals b.ProjectNo
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            where e.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                a.ApprovalStatus,
                                a.ReceiveDate,
                                a.ProposeToRaHead,
                                a.SubmissionDate,
                                a.ApprovalDate,
                                a.AnnexureNo,
                                a.ValidUpTo,
                                a.Remarks,
                                a.AnnexrureApprovalID
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }
    }
}
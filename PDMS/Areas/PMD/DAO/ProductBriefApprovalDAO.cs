using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class ProductBriefApprovalDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private readonly CommonMailer _mailer = new CommonMailer();

        #region Product Brief Approval by LM

        public object GetProjectListForLM(string department)
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
            string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
            string empCode = HttpContext.Current.Session["EmployeeCode"].ToString();

            if (dptCode == "0001") // For PMD
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    string stringEmpId = empId.ToString();

                    var list = (from p in db.ProductBriefs
                        join v in db.VW_ProductProposal on p.ProjectNo equals v.ProjectNo
                        join r in db.EmpProjectMappings on p.ProjectNo equals r.ProjectNo
                        where !(from d in db.ProductBriefApprovals
                                  where d.DepartmentCode == dptCode && d.EmployeeID == stringEmpId
                                  select d.ProjectNo).Contains(p.ProjectNo)
                              && (from u in db.EmployeeInfoes where u.LM_Code == empCode select u.EmployeeID).Contains(
                                  (int) r.EmployeeID)
                              && v.Department == department
                                select new
                        {
                            p.ProductBriefID,
                            v.ProposalNo,
                            p.ProjectNo,
                            v.GenericStrength,
                            v.DosageName,
                            v.ProposalDate
                        }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                    return list;
                }
            }

            if (dptCode == "0003") // For FRD
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    string stringEmpId = empId.ToString();

                    var list = (from p in db.ProductBriefs
                        join v in db.VW_ProductProposal on p.ProjectNo equals v.ProjectNo
                        where ((from d in db.ProductBriefApprovals where d.AssignRole == "GC / GPM" && d.ApprovalStatus == "Approved" select d.ProjectNo).Contains(p.ProjectNo)) &&
                            !(from d in db.ProductBriefApprovals
                                  where d.DepartmentCode == dptCode && d.EmployeeID == stringEmpId
                                  select d.ProjectNo).Contains(p.ProjectNo)                        
                        select new
                        {
                            p.ProductBriefID,
                            v.ProposalNo,
                            p.ProjectNo,
                            v.GenericStrength,
                            v.DosageName,
                            v.ProposalDate
                        }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                    return list;
                }
            }

            return "";
        }

        public bool InsertOrUpdateProductBriefApprovalLM(ProductBriefApproval mst, string formName, string deptName)
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
            string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
            string dptSrtNm = HttpContext.Current.Session["DPTShortName"].ToString();
            
            IUMode = "I";
            string status = "";
            string ApprovalStatus = "";

            if (mst.ProductBriefApprovalID == 0)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        if (dptCode == "0001")
                        {
                            mst.AssignRole = "GC / GPM";
                            mst.Slno = 1;
                        }
                        else
                        {
                            mst.AssignRole = "Head Of FD";
                            mst.Slno = 2;
                        }
                     
                        mst.ApprovalDate = DateTime.Today;
                        mst.EmployeeID = empId.ToString();
                        mst.DepartmentCode = dptCode;

                        obj.ProductBriefApprovals.Add(mst);
                        obj.SaveChanges();

                        MaxID = mst.ProductBriefApprovalID.ToString();
                        MaxCode = mst.ProductBriefApprovalID.ToString();

                        _adt.InsertAudit("frmProductBriefApproval", "ProductBriefApproval", IUMode, mst.ProductBriefID.ToString(), mst.ProductBriefApprovalID);

                        var projectList = (from a in obj.ProductBriefApprovals
                                           join d in obj.DepartmentInfoes on a.DepartmentCode equals d.DepartmentCode
                                           where a.ProjectNo == mst.ProjectNo && a.ApprovalStatus == "Approved"
                                           select new
                                           {
                                               a.EmployeeID,
                                               d.ShortName
                                           }).ToList().Distinct();

                        if (projectList.Count() > 0)
                        {
                            foreach (var item in projectList)
                            {
                                if (status == "")
                                {
                                    status = item.ShortName;
                                }
                                else
                                {
                                    status = status + ',' + item.ShortName;
                                }
                            }
                            ApprovalStatus = "Approved by LM : " + dptSrtNm + "  " + " " + status;
                        }
                        else
                        {
                            ApprovalStatus = "Not Approved";
                        }

                        var enteredBy = empId.ToString();

                        _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, mst.ApprovalDate, mst.ApprovalDate, ApprovalStatus, enteredBy, mst.ProductBriefApprovalID);

                        if (dptCode == "0001" && mst.ApprovalStatus == "Approved") // Informing FD
                        {
                            NotifyMail(mst.ProjectNo, "matin@squaregroup.com; m.rahman@squaregroup.com", "frmProdBriefLMApproval");
                        }
                        if (dptCode == "0003" && mst.ApprovalStatus == "Approved") // Informing Atiq Sir
                        {
                            var chk = (from t in obj.VW_ProductProposal
                                where t.ProjectNo == mst.ProjectNo
                                select t).FirstOrDefault();

                            if (chk.NatureOfProduct == "0001" || chk.NatureOfProduct == "0002" || chk.NatureOfProduct == "0099" || chk.NatureOfProduct == "0110")
                            {
                                NotifyMail(mst.ProjectNo, "muntaseer@squaregroup.com", "frmProductBriefApproval");
                            }
                            else if (chk.NatureOfProduct == "0100" || chk.NatureOfProduct == "0102" || chk.NatureOfProduct == "0103" || chk.NatureOfProduct == "0106" || chk.NatureOfProduct == "0107")
                            {
                                NotifyMail(mst.ProjectNo, "jayantadg@squaregroup.com", "frmProductBriefApproval");
                            }
                        }

                        return true;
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
            else
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        IUMode = "U";
                        db.ProductBriefApprovals.Attach(mst);

                        var entry = db.Entry(mst);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Comments).IsModified = true;
                        entry.Property(e => e.ApprovalStatus).IsModified = true;
                        entry.Property(e => e.EmployeeID).IsModified = false;
                        entry.Property(e => e.ApprovalDate).IsModified = false;
                        entry.Property(e => e.AssignRole).IsModified = false;
                        entry.Property(e => e.Slno).IsModified = false;
                        entry.Property(e => e.DepartmentCode).IsModified = false;

                        db.SaveChanges();

                        MaxID = mst.ProductBriefID.ToString();
                        MaxCode = mst.ProductBriefID.ToString();

                        _adt.InsertAudit("frmProductBriefApproval", "ProductBriefApproval", IUMode, mst.ProductBriefID.ToString(), mst.ProductBriefApprovalID);

                        var projectList = (from a in db.ProductBriefApprovals
                                           join d in db.DepartmentInfoes on a.DepartmentCode equals d.DepartmentCode
                                           where a.ProjectNo == mst.ProjectNo && a.ApprovalStatus == "Approved"
                                           select new
                                           {
                                               a.EmployeeID,
                                               d.ShortName
                                           }).ToList().Distinct();

                        if (projectList.Count() > 0)
                        {
                            foreach (var item in projectList)
                            {
                                if (status == "")
                                {
                                    status = item.ShortName;
                                }
                                else
                                {
                                    status = status + ',' + item.ShortName;
                                }
                            }
                            ApprovalStatus = "Approved by" + " " + status;
                        }
                        else
                        {
                            ApprovalStatus = "Not Approved";
                        }

                        var enteredBy = empId.ToString();

                        _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, mst.ApprovalDate, mst.ApprovalDate, ApprovalStatus, enteredBy, mst.ProductBriefApprovalID);

                        return true;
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

            return false;
        }

        public object GetBriefApprovalListLM(string department)
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
            string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
            string stringEmpId = empId.ToString();

            using (PDMSEntities db = new PDMSEntities())
            {
                var list = (from p in db.ProductBriefApprovals
                            join v in db.VW_ProductProposal on p.ProjectNo equals v.ProjectNo
                            join r in db.EmpProjectMappings on p.ProjectNo equals r.ProjectNo
                            join g in db.GanttChartMsts on p.ProjectNo equals g.ProjectNo into ganttChartGrp
                            from g in ganttChartGrp.DefaultIfEmpty()
                            where p.DepartmentCode == dptCode && p.EmployeeID == stringEmpId && v.Department == department
                                  && !(from u in db.ProductBriefApprovals where u.AssignRole == "Head Of PMD" select u.ProjectNo).Contains(p.ProjectNo) 
                            select new
                            {
                                p.ProductBriefApprovalID,
                                p.ProductBriefID,
                                v.ProposalNo,
                                p.ProjectNo,
                                v.GenericStrength,
                                v.DosageName,
                                v.ProposalDate,
                                p.ApprovalStatus,
                                p.Comments,
                                p.ApprovalDate,
                                GanttChartMstID = (int?)g.GanttChartMstID
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        private void NotifyMail(string propNo, string maillist, string formName)
        {
            string subject = "Product Brief: Approval Needed";

            using (PDMSEntities obj = new PDMSEntities())
            {

                var prjdtl = (from t in obj.VW_ProductInfo
                              where t.ProjectNo == propNo
                              select t).FirstOrDefault();

                string body = ("Product Info " + Environment.NewLine
                            + Environment.NewLine + Environment.NewLine + "Project No: " + propNo
                            + Environment.NewLine + Environment.NewLine + "Generic & Strength: " + prjdtl.GenericStrength
                            + Environment.NewLine + Environment.NewLine + "Dosage From: " + prjdtl.DosageName
                            + Environment.NewLine + Environment.NewLine + "Concern PMD Personnel: " + prjdtl.EmployeeName);

                _mailer.SendMail(maillist, subject, body);
                _mailer.MailLogger(propNo, "Project", body, formName, "True", "", "", 0);
                //_mailer.MailLogger(propNo, "Proposal", m.Email, formName, status.ToString(), "", "", mailer.FirstOrDefault().ID);
            }
        }

        #endregion

        #region Product Brief Approval By Director

        public object GetProjectList(string department)
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
            string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
            using (PDMSEntities db = new PDMSEntities())
            {
                string stringEmpId = empId.ToString();

                var list = (from p in db.ProductBriefs
                                //join x in db.ProjectApprovalMsts on t.ProjectNo equals x.ProjectNo
                            join v in db.VW_ProductProposal on p.ProjectNo equals v.ProjectNo
                            join r in db.EmpProjectMappings on p.ProjectNo equals r.ProjectNo
                            where
                                ((from d in db.ProductBriefApprovals where d.AssignRole == "GC / GPM" select d.ProjectNo).Contains(p.ProjectNo)) &&
                                ((from d in db.ProductBriefApprovals where d.AssignRole == "Head Of FD" select d.ProjectNo).Contains(p.ProjectNo)) &&
                                !(from d in db.ProductBriefApprovals where d.DepartmentCode == dptCode && d.EmployeeID == stringEmpId select d.ProjectNo).Contains(p.ProjectNo) &&
                                r.EmployeeID == empId && v.Department == department

                            //orderby p.ProjectNo descending
                            select new
                            {
                                p.ProductBriefID,
                                v.ProposalNo,
                                p.ProjectNo,
                                v.GenericStrength,
                                v.DosageName,
                                v.ProposalDate
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public bool InsertOrUpdateProductBriefApproval(ProductBriefApproval mst, string formName, string deptName)
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
            string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
            IUMode = "I";
            string status = "";
            string approvalStatus = "";

            if (mst.ProductBriefApprovalID == 0)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {

                        mst.AssignRole = "Head Of PMD";
                        mst.Slno = 3;
                        mst.ApprovalDate = DateTime.Today;
                        mst.EmployeeID = empId.ToString();
                        mst.DepartmentCode = dptCode;

                        obj.ProductBriefApprovals.Add(mst);
                        obj.SaveChanges();

                        MaxID = mst.ProductBriefApprovalID.ToString();
                        MaxCode = mst.ProductBriefApprovalID.ToString();

                        _adt.InsertAudit("frmProductBriefApproval", "ProductBriefApproval", IUMode, mst.ProductBriefID.ToString(), mst.ProductBriefApprovalID);

                        var projectList = (from a in obj.ProductBriefApprovals
                                           join d in obj.DepartmentInfoes on a.DepartmentCode equals d.DepartmentCode
                                           where a.ProjectNo == mst.ProjectNo && a.ApprovalStatus == "Approved"
                                           select new
                                           {
                                               a.EmployeeID,
                                               d.ShortName
                                           }).ToList().Distinct();

                        if (projectList.Count() > 0)
                        {
                            foreach (var item in projectList)
                            {
                                if (status == "")
                                {
                                    status = item.ShortName;
                                }
                                else
                                {
                                    status = status + ',' + item.ShortName;
                                }
                            }
                            approvalStatus = "Approved by" + " " + status;
                        }
                        else
                        {
                            approvalStatus = "Not Approved";
                        }

                        var enteredBy = empId.ToString();
                        var enteredDate = DateTime.Now;

                        _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, mst.ApprovalDate, mst.ApprovalDate, approvalStatus, enteredBy, mst.ProductBriefApprovalID);

                        return true;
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
            else
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        IUMode = "U";
                        db.ProductBriefApprovals.Attach(mst);

                        var entry = db.Entry(mst);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Comments).IsModified = true;
                        entry.Property(e => e.ApprovalStatus).IsModified = true;
                        entry.Property(e => e.EmployeeID).IsModified = false;
                        entry.Property(e => e.ApprovalDate).IsModified = false;
                        entry.Property(e => e.AssignRole).IsModified = false;
                        entry.Property(e => e.Slno).IsModified = false;
                        entry.Property(e => e.DepartmentCode).IsModified = false;

                        db.SaveChanges();

                        MaxID = mst.ProductBriefID.ToString();
                        MaxCode = mst.ProductBriefID.ToString();

                        _adt.InsertAudit("frmProductBriefApproval", "ProductBriefApproval", IUMode, mst.ProductBriefID.ToString(), mst.ProductBriefApprovalID);

                        var projectList = (from a in db.ProductBriefApprovals
                                           join d in db.DepartmentInfoes on a.DepartmentCode equals d.DepartmentCode
                                           where a.ProjectNo == mst.ProjectNo && a.ApprovalStatus == "Approved"
                                           select new
                                           {
                                               a.EmployeeID,
                                               d.ShortName
                                           }).ToList().Distinct();

                        if (projectList.Count() > 0)
                        {
                            foreach (var item in projectList)
                            {
                                if (status == "")
                                {
                                    status = item.ShortName;
                                }
                                else
                                {
                                    status = status + ',' + item.ShortName;
                                }
                            }
                            approvalStatus = "Approved by" + " " + status;
                        }
                        else
                        {
                            approvalStatus = "Not Approved";
                        }

                        var enteredBy = empId.ToString();
                        var enteredDate = DateTime.Now;

                        _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, mst.ApprovalDate, mst.ApprovalDate, approvalStatus, enteredBy, mst.ProductBriefApprovalID);

                        return true;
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

            return false;
        }

        public object GetBriefApprovalList(string department)
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
            string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
            string stringEmpId = empId.ToString();
            using (PDMSEntities db = new PDMSEntities())
            {
                var list = (from p in db.ProductBriefApprovals
                                //join x in db.ProjectApprovalMsts on t.ProjectNo equals x.ProjectNo
                            join v in db.VW_ProductProposal on p.ProjectNo equals v.ProjectNo
                            join r in db.EmpProjectMappings on p.ProjectNo equals r.ProjectNo
                            join g in db.GanttChartMsts on p.ProjectNo equals g.ProjectNo into ganttChartGrp
                            from g in ganttChartGrp.DefaultIfEmpty()
                            where p.DepartmentCode == dptCode && p.EmployeeID == stringEmpId

                                  //&& !(from g in db.GanttChartMsts select g.ProjectNo).Contains(p.ProjectNo)
                                  && r.EmployeeID == empId
                                  && v.Department == department
                            //orderby p.ProjectNo descending
                            select new
                            {
                                p.ProductBriefApprovalID,
                                p.ProductBriefID,
                                v.ProposalNo,
                                p.ProjectNo,
                                v.GenericStrength,
                                v.DosageName,
                                v.ProposalDate,
                                p.ApprovalStatus,
                                p.Comments,
                                p.ApprovalDate,
                                GanttChartMstID = (int?)g.GanttChartMstID
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        #endregion

    }
}
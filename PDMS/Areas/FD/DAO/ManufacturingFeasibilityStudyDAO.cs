using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;
using System.Data;

namespace PDMS.Areas.FD.DAO
{
    public class ManufacturingFeasibilityStudyDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        readonly DbHelper _dh = new DbHelper();
        private readonly CommonMailer _mailer = new CommonMailer();

        #region MF Study

        public object GetProposalListForManufactureFeasibility()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var proposalList = (from t in db.VW_ProductProposal
                                    join xm in db.ProposalUnitSelectionMsts on t.ProposalNo equals xm.ProposalNo
                                    join xd in db.ProposalUnitSelectionDtls on xm.UnitSelectMstID equals xd.UnitSelectMstID
                                    //orderby t.ProposalNo descending
                                    where ((from xtr in db.EmpUnitMappings where xtr.EmpID == empId select xtr.UnitCode).Contains(xd.CompUnitCode)
                                    && (from tt in db.EmpProposalMappings where tt.EmployeeID == empId select tt.ProposalNo).Contains(xm.ProposalNo)   // Added this line for employee mapping
                                    && !(from u in db.ManufacturingFeasibilityStudies select u.ProposalNo).Contains(t.ProposalNo))
                                     && t.ApprovedStatus == "Approved"
                                    select new
                                    {
                                        xm.UnitSelectMstID,
                                        t.ProposalNo,
                                        t.ProposalID,
                                        t.ProposalDate,
                                        t.ProductNatureName,
                                        t.TherapeuticClass,
                                        t.TherapeuticName,
                                        t.GenericStrength,
                                        t.Indication,
                                        t.DosageForm,
                                        t.DosageName,
                                        t.Department,
                                        t.PackSize,
                                        t.PackSizeName,
                                        t.RouteOfAdministration,
                                        t.RouteOfAdminName,
                                        t.ModeOfPackaging,
                                        t.PackagingName,
                                        t.TentativePriceRange,
                                        t.Reference,
                                        t.UnitSalesYear,
                                        t.UnitSalesMonth

                                    }).Distinct().ToList().OrderByDescending(x => x.ProposalNo);

                return proposalList;
            }
        }

        public object GetProposalManufactureList()
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            using (PDMSEntities db = new PDMSEntities())
            {
                var proposalList = (from t in db.VW_ProductProposal
                                    join u in db.ManufacturingFeasibilityStudies on t.ProposalNo equals u.ProposalNo
                                    where !(from c in db.ManufacturerFeasibilityReports select c.ProposalNo).Contains(t.ProposalNo)
                                        && (from xm in db.ProposalUnitSelectionMsts
                                            join xd in db.ProposalUnitSelectionDtls on xm.UnitSelectMstID equals xd.UnitSelectMstID
                                            where (from xtr in db.EmpUnitMappings where xtr.EmpID == empId select xtr.UnitCode).Contains(xd.CompUnitCode)
                                            select xm.ProposalNo).Contains(t.ProposalNo)
                                        && (from tt in db.EmpProposalMappings where tt.EmployeeID == empId select tt.ProposalNo).Contains(u.ProposalNo)   // Added this line for employee mapping
                                              && t.ApprovedStatus == "Approved"
                                    //orderby t.ProposalNo descending
                                    select new
                                    {
                                        t.TherapeuticClass,
                                        t.DosageForm,
                                        t.ModeOfPackaging,
                                        t.ProposalID,
                                        t.ProposalNo,
                                        t.GenericStrength,
                                        t.PackSizeName,
                                        t.PackagingName,
                                        t.DosageName,
                                        t.TherapeuticName,
                                        t.ProductNatureName,
                                        t.Department,
                                        u.ManufacturingFeasibilityMstID,
                                        u.NameOfAPI,
                                        u.CompendialRM,
                                        u.CompendialProduct,
                                        u.ProposedSalesForeCast,
                                        u.CapacityOfProduction,
                                        u.StorageCondition,
                                        u.RldProductName,
                                        u.RldAPI,
                                        u.RldManufacturer,
                                        u.RldStrengthCode,
                                        u.RldDosageFormCode,
                                        u.RldModeOfPackaging,
                                        u.RldPackSize,
                                        u.RldStorageCondition,
                                        u.RldReferences,
                                        u.FirstMarketedCompany,
                                        u.FirstMarketedTradeName,
                                        u.RiskAssessment,
                                    }).Distinct().ToList().OrderByDescending(x => x.ProposalNo);

                return proposalList;
            }
        }

        internal DataTable GetMFStudyRPT(string proposalNo)
        {
            string qry = "Select * from VW_RPT_MFStudy where ProposalNo= '" + proposalNo + "'";

            DataTable mFStudyList = _dh.GetDataTable(qry);
            return mFStudyList;
        }

        public bool InsertOrUpdateManufactureFeasibility(ManufacturingFeasibilityStudy mfs, string formName, string deptName)
        {
            try
            {
                IUMode = "I";
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                string companyCode = HttpContext.Current.Session["CompanyCode"].ToString().Replace('\\', ' ').Replace('"', ' ').Trim();
                string unitCode = HttpContext.Current.Session["UnitCode"].ToString().Replace('\\', ' ').Replace('"', ' ').Trim();

                if (mfs.ManufacturingFeasibilityMstID == 0)
                {
                    using (PDMSEntities obj = new PDMSEntities())
                    {
                        try
                        {
                            mfs.RiskAssessmentEnteredBy = HttpContext.Current.Session["empID"].ToString();
                            mfs.RiskAssessmentEnteredDate = DateTime.Now;
                            mfs.CompanyCode = companyCode;
                            mfs.CompUnitCode = unitCode;
                            mfs.Startdate = DateTime.Now;
                            obj.ManufacturingFeasibilityStudies.Add(mfs);
                            obj.SaveChanges();

                            MaxID = mfs.ManufacturingFeasibilityMstID.ToString();

                            _adt.InsertAudit("frmManufacturingFeasibilityStudy", "ManufacturingFeasibilityStudy", IUMode, mfs.ProposalNo, mfs.ManufacturingFeasibilityMstID);

                            var enteredBy = empId.ToString();
                            DateTime today = DateTime.Now;
                            _adt.InsertActivityStatus("", mfs.ProposalNo, formName, deptName, today, today, "Complete", enteredBy, mfs.ManufacturingFeasibilityMstID);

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
                            db.ManufacturingFeasibilityStudies.Attach(mfs);

                            var entry = db.Entry(mfs);
                            entry.State = EntityState.Modified;

                            entry.Property(e => e.NameOfAPI).IsModified = true;
                            entry.Property(e => e.CompendialRM).IsModified = true;
                            entry.Property(e => e.Startdate).IsModified = false;
                            entry.Property(e => e.CompendialProduct).IsModified = true;
                            entry.Property(e => e.ProposedSalesForeCast).IsModified = true;
                            entry.Property(e => e.CapacityOfProduction).IsModified = true;
                            entry.Property(e => e.StorageCondition).IsModified = true;
                            entry.Property(e => e.RldProductName).IsModified = true;
                            entry.Property(e => e.RldAPI).IsModified = true;
                            entry.Property(e => e.RldManufacturer).IsModified = true;
                            entry.Property(e => e.RldStrengthCode).IsModified = true;
                            entry.Property(e => e.RldDosageFormCode).IsModified = true;
                            entry.Property(e => e.RldModeOfPackaging).IsModified = true;
                            entry.Property(e => e.RldPackSize).IsModified = true;
                            entry.Property(e => e.RldStorageCondition).IsModified = true;
                            entry.Property(e => e.RldReferences).IsModified = true;
                            entry.Property(e => e.FirstMarketedCompany).IsModified = true;
                            entry.Property(e => e.FirstMarketedTradeName).IsModified = true;
                            entry.Property(e => e.RiskAssessment).IsModified = true;
                            entry.Property(e => e.CompanyCode).IsModified = false;
                            entry.Property(e => e.CompUnitCode).IsModified = false;
                            entry.Property(e => e.RiskAssessmentEnteredBy).IsModified = false;
                            entry.Property(e => e.RiskAssessmentEnteredDate).IsModified = false;


                            db.SaveChanges();

                            MaxCode = mfs.ManufacturingFeasibilityMstID.ToString();
                            MaxID = mfs.ManufacturingFeasibilityMstID.ToString();
                            _adt.InsertAudit("frmManufacturingFeasibilityStudy", "ManufacturingFeasibilityStudy", IUMode, mfs.ProposalNo, mfs.ManufacturingFeasibilityMstID);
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
            catch (Exception e)
            {
                Console.WriteLine(e);
                throw;
            }
        }

        #endregion MF Study

        #region MF Reports

        private string status = "";
        private string mfrStatus = "";

        public object GetProposalListForReport()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
                string dptShortName = HttpContext.Current.Session["DPTShortName"].ToString();
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                string companyCode = HttpContext.Current.Session["CompanyCode"].ToString().Replace('\\', ' ').Replace('"', ' ').Trim();
                string unitCode = HttpContext.Current.Session["UnitCode"].ToString().Replace('\\', ' ').Replace('"', ' ').Trim();

                //var proposalList = (from t in db.VW_ProductProposal
                //    where (from u in db.ManufacturingFeasibilityStudies select u.ProposalNo).Contains(t.ProposalNo)
                //    && (from x in db.ManufacturerFeasibilityReports where x.DepartmentCode == dptCode && x.ProposalNo != t.ProposalNo select x.ProposalNo).Contains(t.ProposalNo)
                //          && t.ApprovedStatus == "Approved"
                //    select t).ToList();

                //var proposalList = (from t in db.VW_ProductProposal
                //                    where (from u in db.ManufacturingFeasibilityStudies select u.ProposalNo).Contains(t.ProposalNo)
                //                          && !(from x in db.ManufacturerFeasibilityReports
                //                               where x.DepartmentCode == dptCode
                //                               select x.ProposalNo).Contains(t.ProposalNo)
                //                    select t).ToList();
                if (dptShortName == "FD")
                {
                    var proposalListForFD = (from t in db.VW_ProductProposal
                                             where (from u in db.ManufacturingFeasibilityStudies where u.CompanyCode == companyCode && u.CompUnitCode == unitCode select u.ProposalNo).Contains(t.ProposalNo)
                                             && !(from x in db.ManufacturerFeasibilityReports
                                                  where x.DepartmentCode == dptCode
                                                  select x.ProposalNo).Contains(t.ProposalNo)
                                             select new
                                             {
                                                 t.ProposalNo,
                                                 t.ProposalID,
                                                 t.ProposalDate,
                                                 t.ProductNatureName,
                                                 t.TherapeuticClass,
                                                 t.TherapeuticName,
                                                 t.GenericStrength,
                                                 t.Indication,
                                                 t.DosageForm,
                                                 t.PackSizeName,
                                                 t.PackagingName,
                                                 t.DosageName,
                                                 t.Department
                                             }).Distinct().ToList().OrderByDescending(x => x.ProposalNo);

                    return proposalListForFD;
                }

                if (dptShortName == "RA")
                {
                    return GetProposalListByDptName("FD", dptCode, empId, companyCode, unitCode);
                }
                if (dptShortName == "ADL")
                {
                    return GetProposalListByDptName("RA", dptCode, empId, companyCode, unitCode);
                }
                if (dptShortName == "QC")
                {
                    return GetProposalListByDptName("ADL", dptCode, empId, companyCode, unitCode);
                }
                if (dptShortName == "PRD")
                {
                    return GetProposalListByDptName("QC", dptCode, empId, companyCode, unitCode);
                }
                if (dptShortName == "PPIC")
                {
                    return GetProposalListByDptName("PRD", dptCode, empId, companyCode, unitCode);
                }
                if (dptShortName == "ENG")
                {
                    return GetProposalListByDptName("PPIC", dptCode, empId, companyCode, unitCode);
                }
                if (dptShortName == "QA")
                {
                    return GetProposalListByDptName("ENG", dptCode, empId, companyCode, unitCode);
                }

                else
                {
                    var proposalList = (from t in db.VW_ProductProposal
                                        join mr in db.ManufacturerFeasibilityReports on t.ProposalNo equals mr.ProposalNo
                                        join d in db.DepartmentInfoes on mr.DepartmentCode equals d.DepartmentCode
                                        where (d.ShortName == "FD"
                                        &&
                                        (from xm in db.ProposalUnitSelectionMsts
                                         join xd in db.ProposalUnitSelectionDtls on xm.UnitSelectMstID equals xd.UnitSelectMstID
                                         where (from xtr in db.EmpUnitMappings where xtr.EmpID == empId select xtr.UnitCode).Contains(xd.CompUnitCode)
                                         select xm.ProposalNo).Contains(t.ProposalNo))
                                            &&
                                              !(from x in db.ManufacturerFeasibilityReports
                                                where x.DepartmentCode == dptCode
                                                select x.ProposalNo).Contains(t.ProposalNo)
                                        select new
                                        {
                                            t.ProposalNo,
                                            t.ProposalID,
                                            t.ProposalDate,
                                            t.ProductNatureName,
                                            t.TherapeuticClass,
                                            t.TherapeuticName,
                                            t.GenericStrength,
                                            t.Indication,
                                            t.DosageForm,
                                            t.PackSizeName,
                                            t.PackagingName,
                                            t.DosageName,
                                            t.Department
                                        }).Distinct().ToList().OrderByDescending(x => x.ProposalNo);

                    return proposalList;
                }
            }
        }

        public object GetProposalListByDptName(string dptName, String dptCode, int empId, string companyCode, string unitCode)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var proposalList = (from t in db.VW_ProductProposal
                                    join mr in db.ManufacturerFeasibilityReports on t.ProposalNo equals mr.ProposalNo
                                    join d in db.DepartmentInfoes on mr.DepartmentCode equals d.DepartmentCode
                                    where ((from u in db.ManufacturingFeasibilityStudies where u.CompanyCode == companyCode && u.CompUnitCode == unitCode select u.ProposalNo).Contains(t.ProposalNo)
                                           &&
                                           d.ShortName == dptName
                                           )
                                          &&
                                          !(from x in db.ManufacturerFeasibilityReports
                                            where x.DepartmentCode == dptCode
                                            select x.ProposalNo).Contains(t.ProposalNo)
                                    select new
                                    {
                                        t.ProposalNo,
                                        t.ProposalID,
                                        t.ProposalDate,
                                        t.ProductNatureName,
                                        t.TherapeuticClass,
                                        t.TherapeuticName,
                                        t.GenericStrength,
                                        t.Indication,
                                        t.DosageForm,
                                        t.PackSizeName,
                                        t.PackagingName,
                                        t.DosageName,
                                        t.Department
                                    }).Distinct().ToList().OrderByDescending(x => x.ProposalNo);

                return proposalList;
            }
        }

        public bool InsertOrUpdateMFReports(ManufacturerFeasibilityReport mfr, string formName, string deptName)
        {
            IUMode = "I";
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
            if (mfr.ManufacturingFeasibilityRepID == 0)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        mfr.CommentsBy = HttpContext.Current.Session["empID"].ToString();
                        mfr.CommentsDate = DateTime.Now;
                        mfr.DepartmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();
                        mfr.CompanyCode = HttpContext.Current.Session["CompanyCode"].ToString().Replace('\\', ' ').Replace('"', ' ').Trim();
                        mfr.CompUnitCode = HttpContext.Current.Session["UnitCode"].ToString().Replace('\\', ' ').Replace('"', ' ').Trim();
                        obj.ManufacturerFeasibilityReports.Add(mfr);
                        obj.SaveChanges();

                        MaxID = mfr.ManufacturingFeasibilityRepID.ToString();

                        NotifyMail(mfr.ProposalNo, mfr.CompUnitCode);

                        _adt.InsertAudit("frmManufacturingFeasibilityReport", "ManufacturerFeasibilityReport", IUMode, mfr.ProposalNo, mfr.ManufacturingFeasibilityRepID);

                        var enteredBy = empId.ToString();
                        DateTime enteredate = DateTime.Now;
                        var deptList = (from a in obj.ManufacturerFeasibilityReports
                                        join d in obj.DepartmentInfoes on a.DepartmentCode equals d.DepartmentCode
                                        where a.ProposalNo == mfr.ProposalNo
                                        select new
                                        {
                                            a.ProposalNo,
                                            d.ShortName
                                        }).ToList().Distinct();

                        if (deptList.Count() > 0)
                        {
                            foreach (var item in deptList)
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
                            mfrStatus = "Manufacturing Feasibility Report done by :" + " " + status;
                        }
                        else
                        {
                            mfrStatus = "Manufacturing Feasibility Report Not Done";
                        }
                        _adt.InsertActivityStatus("", mfr.ProposalNo, formName, deptName, enteredate, enteredate, mfrStatus, enteredBy, mfr.ManufacturingFeasibilityRepID);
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
                        db.ManufacturerFeasibilityReports.Attach(mfr);

                        var entry = db.Entry(mfr);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Comments).IsModified = true;
                        entry.Property(e => e.SpecialPrecautions).IsModified = true;
                        entry.Property(e => e.DepartmentCode).IsModified = false;
                        entry.Property(e => e.CommentsBy).IsModified = false;
                        entry.Property(e => e.CommentsDate).IsModified = false;

                        db.SaveChanges();

                        MaxCode = mfr.ManufacturingFeasibilityRepID.ToString();
                        MaxID = mfr.ManufacturingFeasibilityRepID.ToString();
                        _adt.InsertAudit("frmManufacturingFeasibilityReport", "ManufacturerFeasibilityReport", IUMode, mfr.ProposalNo, mfr.ManufacturingFeasibilityRepID);

                        var enteredBy = empId.ToString();
                        DateTime enteredate = DateTime.Now;
                        var deptList = (from a in db.ManufacturerFeasibilityReports
                                        join d in db.DepartmentInfoes on a.DepartmentCode equals d.DepartmentCode
                                        where a.ProposalNo == mfr.ProposalNo
                                        select new
                                        {
                                            a.ProposalNo,
                                            d.ShortName
                                        }).ToList().Distinct();

                        if (deptList.Count() > 0)
                        {
                            foreach (var item in deptList)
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
                            mfrStatus = "Manufacturing Feasibility Report done by : " + status;
                        }
                        else
                        {
                            mfrStatus = "Manufacturing Feasibility Report Not Done";
                        }
                        _adt.InsertActivityStatus("", mfr.ProposalNo, formName, deptName, enteredate, enteredate, mfrStatus, enteredBy, mfr.ManufacturingFeasibilityRepID);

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

        public object GetFeasibilityReportList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
                string companyCode = HttpContext.Current.Session["CompanyCode"].ToString().Replace('\\', ' ').Replace('"', ' ').Trim();
                string unitCode = HttpContext.Current.Session["UnitCode"].ToString().Replace('\\', ' ').Replace('"', ' ').Trim();
                var proposalList = (from t in db.VW_ProductProposal
                                    join m in db.ManufacturerFeasibilityReports on t.ProposalNo equals m.ProposalNo
                                    where m.DepartmentCode == dptCode
                                    && m.CompanyCode == companyCode && m.CompUnitCode == unitCode
                                    //(from xm in db.ProposalUnitSelectionMsts
                                    // join xd in db.ProposalUnitSelectionDtls on xm.UnitSelectMstID equals xd.UnitSelectMstID
                                    // where (from xtr in db.EmpUnitMappings where xtr.EmpID == empId select xtr.UnitCode).Contains(xd.CompUnitCode)
                                    // select xm.ProposalNo).Contains(t.ProposalNo)

                                    //&& t.ApprovedStatus == "Approved"
                                    orderby t.ProposalNo descending
                                    select new
                                    {
                                        m.ManufacturingFeasibilityRepID,
                                        m.ProposalNo,
                                        t.ProductNatureName,
                                        t.TherapeuticClass,
                                        t.TherapeuticName,
                                        t.GenericStrength,
                                        t.Indication,
                                        t.DosageForm,
                                        t.DosageName,
                                        t.Department,
                                        t.PackSizeName,
                                        t.PackagingName,
                                        m.Comments
                                    }).ToList().OrderByDescending(x => x.ProposalNo);
                return proposalList;
            }
        }


        private void NotifyMail(string propNo, string unitCode)
        {
            string dptShortName = HttpContext.Current.Session["DPTShortName"].ToString();

            string subject = "Need Your Comment on Manufacturing Feasibility: A New Product";
            string body = "Dear Sir," +
                          Environment.NewLine +
                          Environment.NewLine +
                          "Requesting your comment for Manufacturing Feasibility for a pending proposal. Proposal No: " + propNo + ". Please check into the system for more details." +
                          Environment.NewLine +
                          Environment.NewLine +
                          "Regards," +
                          Environment.NewLine +
                          Environment.NewLine +
                          "PDMS Team" +
                          Environment.NewLine +
                          Environment.NewLine +
                          "Note: This is an automated e-mail. Do not reply.";



            //using (PDMSEntities db = new PDMSEntities())
            //{
            //    var ml = from t in db.MlConfSequences
            //             where t.DeptShortName == dptShortName
            //             && t.FormName == "frmManufacturingFeasibilityReport"
            //             && t.CompUnitCode == unitCode

            //             select new
            //             {
            //                 t.Email
            //             };

            //    foreach (var u in ml)
            //    {
            //        MailSender(u.Email, subject, body, propNo);
            //    }
            //}


            if (HttpContext.Current.Session["UnitCode"].ToString().Replace('\\', ' ').Replace('"', ' ').Trim() == "0001") // For Dhaka Unit
            {
                //TODO: add department wise email address
                if (dptShortName == "FD")
                {
                    MailSender("anwar.hossain@squaregroup.com; abdullahmizan@squaregroup.com; sansary@squaregroup.com; anisur.raheman@squaregroup.com; deepak.g@squaregroup.com", subject, body, propNo);
                }
                if (dptShortName == "RA")
                {
                    MailSender("naima@squaregroup.com", subject, body, propNo);
                }
                if (dptShortName == "ADL")
                {
                    MailSender("anfalur@squaregroup.com; absar@squaregroup.com; gkumar@squaregroup.com", subject, body, propNo);
                }
                if (dptShortName == "QC")
                {
                    MailSender("muntasir@squaregroup.com; soma@squaregroup.com; razib@squaregroup.com", subject, body, propNo);
                }
                if (dptShortName == "PRD")
                {
                    MailSender("rana@squaregroup.com; razzaque@squaregroup.com; rokon@sqquaregroup.com; mahmud1@squaregroup.com; dipalok@squaregroup.com; jahid@squaregroup.com; kibria@squaregroup.com; mohon@squaregroup.com; jani@squaregroup.com", subject, body, propNo);
                }
                if (dptShortName == "PPIC")
                {
                    MailSender("nazrul@squaregroup.com; kawsher@squaregroup.com", subject, body, propNo);
                }
                if (dptShortName == "ENG")
                {
                    MailSender("anjankumar@squaregroup.com", subject, body, propNo);
                }
                if (dptShortName == "QA")
                {
                    MailSender("sabita@squaregroup.com; khalil@squaregroup.com; ashrafuz@squaregroup.com; sadique@squaregroup.com; tanjiul@squaregroup.com; motaher@squaregroup.com",subject,body,propNo);
                }
            }
            else // For Pabna Unit
            {

                if (dptShortName == "FD")
                {
                    MailSender("hosna@squaregroup.com", subject, body, propNo);
                }
                if (dptShortName == "RA")
                {
                    MailSender("jkhandakar@squaregroup.com", subject, body, propNo);
                }
                if (dptShortName == "ADL")
                {
                    MailSender("alim_spl@squaregroup.com", subject, body, propNo);
                }
                if (dptShortName == "QC")
                {
                    MailSender("khairul@squaregroup.com; shawkat_ali@squaregroup.com; mosaddaque@squaregroup.com; lathiful@squaregroup.com", subject, body, propNo);
                }
                if (dptShortName == "PRD")
                {
                    MailSender("akm@squaregroup.com, amritya@squaregroup.com, mahbubur@squaregroup.com; khairul@squaregroup.com", subject, body, propNo);
                }
                if (dptShortName == "PPIC")
                {
                    MailSender("arif-agrovet@squaregroup.com", subject, body, propNo);
                }
                if (dptShortName == "ENG")
                {
                    MailSender("razzak-spl@squaregroup.com; prokash@squaregroup.com; bashir.abdullah@squaregroup.com; rubel-cd@squaregroup.com", subject, body, propNo);
                }
                if (dptShortName == "QA")
                {
                    MailSender("nabila@squaregroup.com; ariful-tsd@squaregroup.com", subject, body, propNo);
                }
            }
        }
    

        private void MailSender(string email, string subject, string body, string propNo)
        {
            bool stats = _mailer.SendMail(email, subject, body);
            _mailer.MailLogger(propNo, "Proposal", email, "frmManufacturingFeasibilityComment", stats.ToString(), "", "", 0);
        }

        #endregion MF Reports
    }
}
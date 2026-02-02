using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.Transaction.DAO
{
    public class ProposalUnitSelectionDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private readonly CommonMailer _mailer = new CommonMailer();

        public List<VW_ProductProposal> GetProposalListForTSD()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                //var proposalList = (from t in db.VW_ProductProposal
                //    join u in db.ProposalUnitSelectionMsts on t.ProposalNo equals u.ProposalNo
                //    where t.ProposalNo != u.ProposalNo
                //          && t.ApprovedStatus == "Approved"
                //    select t).ToList();

                var proposalList = (from t in db.VW_ProductProposal
                                    orderby t.ProposalNo descending
                                    //join u in db.ProposalUnitSelectionMsts on t.ProposalNo equals u.ProposalNo
                                    where t.ApprovedStatus == "Approved"
                           && !(from p in db.ProposalUnitSelectionMsts select p.ProposalNo).Contains(t.ProposalNo)
                                    select t).ToList();

                //var proposalList = db.VW_ProductProposal.Where(x => x.ApprovedStatus == "Approved").Select(x => x).ToList();
                return proposalList;
            }
        }

        public object GetProposalUnitList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var proposalList = (from t in db.VW_ProductProposal
                                    join u in db.ProposalUnitSelectionMsts on t.ProposalNo equals u.ProposalNo
                                    where t.ApprovedStatus == "Approved"
                                     && !(from m in db.ManufacturingFeasibilityStudies select m.ProposalNo).Contains(t.ProposalNo)
                                    orderby t.ProposalNo descending
                                    select new
                                    {
                                        t.NatureOfProduct,
                                        t.TherapeuticClass,
                                        t.DosageForm,
                                        t.RouteOfAdministration,
                                        t.PackSize,
                                        t.ModeOfPackaging,
                                        t.ProposalID,
                                        t.ProposalNo,
                                        t.ProposalDate,
                                        t.GenericStrength,
                                        t.Indication,
                                        t.TentativePriceRange,
                                        t.Reference,
                                        t.UnitSalesMonth,
                                        t.UnitSalesYear,
                                        t.ValueSalesYear,
                                        t.ProposedBy,
                                        t.ProposedDate,
                                        t.ProposedByComments,
                                        t.CheckedBy,
                                        t.CheckedDate,
                                        t.CheckedByComments,
                                        t.ApprovedBy,
                                        t.ApprovedDate,
                                        t.ApprovedByComments,
                                        t.Remarks,
                                        t.PackSizeName,
                                        t.PackagingName,
                                        t.RouteOfAdminName,
                                        t.DosageName,
                                        t.TherapeuticName,
                                        t.ProductNatureName,
                                        t.CheckedStatus,
                                        t.ApprovedStatus,
                                        t.Department,
                                        RemarksProposalUnitSelect=u.Remarks,
                                        u.UnitSelectMstID
                                    }).ToList();

                return proposalList;
            }
        }

        public object GetProposalUnitDetailList(int unitselectMst)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var list = (from t in db.ProposalUnitSelectionDtls
                            join u in db.CompanyInfoes on t.CompanyCode equals u.CompanyCode
                            join v in db.CompUnitInfoes on t.CompUnitCode equals v.CompUnitCode
                            where t.UnitSelectMstID == unitselectMst
                            select new
                            {
                                t.UnitSelectDtlID,
                                t.UnitSelectMstID,
                                t.CompUnitCode,
                                v.CompUnitName,
                                u.CompanyName,
                                t.CompanyCode
                            }).ToList();

                return list;
            }
        }

        public bool InsertOrUpdateProposalUnit(ProposalUnitSelectionMst proposalUnitSelectionMst, List<ProposalUnitSelectionDtl> proposalUnitSelectionDtl, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";

            if (proposalUnitSelectionMst.UnitSelectMstID == 0)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        proposalUnitSelectionMst.UnitSelectBy = HttpContext.Current.Session["empID"].ToString();
                        proposalUnitSelectionMst.UnitSelectDate = DateTime.Today;
                        isTrue = true;

                        obj.ProposalUnitSelectionMsts.Add(proposalUnitSelectionMst);
                        obj.SaveChanges();

                        MaxCode = proposalUnitSelectionMst.UnitSelectMstID.ToString();
                        MaxID = proposalUnitSelectionMst.UnitSelectMstID.ToString();

                        _adt.InsertAudit("frmProposalUnitSelection", "ProposalUnitSelectionMst", IUMode, proposalUnitSelectionMst.ProposalNo, proposalUnitSelectionMst.UnitSelectMstID);

                        var status = "";

                        if (proposalUnitSelectionMst.UnitSelectDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        NotifyMail(proposalUnitSelectionDtl, proposalUnitSelectionMst.ProposalNo);

                        _adt.InsertActivityStatus("", proposalUnitSelectionMst.ProposalNo, formName, deptName, proposalUnitSelectionMst.UnitSelectDate, proposalUnitSelectionMst.UnitSelectDate, status, proposalUnitSelectionMst.UnitSelectBy, proposalUnitSelectionMst.UnitSelectMstID);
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
                        db.ProposalUnitSelectionMsts.Attach(proposalUnitSelectionMst);

                        var entry = db.Entry(proposalUnitSelectionMst);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.ProposalNo).IsModified = true;
                        entry.Property(e => e.UnitSelectBy).IsModified = false;
                        entry.Property(e => e.UnitSelectDate).IsModified = false;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();

                        isTrue = true;

                        MaxCode = proposalUnitSelectionMst.UnitSelectMstID.ToString();
                        MaxID = proposalUnitSelectionMst.UnitSelectMstID.ToString();

                        _adt.InsertAudit("frmProposalUnitSelection", "ProposalUnitSelectionMst", IUMode, proposalUnitSelectionMst.UnitSelectMstID.ToString(), Convert.ToInt32(proposalUnitSelectionMst.ProposalNo));
                        //return isTrue;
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

            if (isTrue)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    if (proposalUnitSelectionDtl != null)
                    {
                        try
                        {
                            foreach (var proposalUnitSelectionDtls in proposalUnitSelectionDtl)
                            {
                                proposalUnitSelectionDtls.UnitSelectMstID = Convert.ToInt32(MaxCode);
                                if (proposalUnitSelectionDtls.UnitSelectDtlID == 0)
                                {
                                    db.ProposalUnitSelectionDtls.Add(proposalUnitSelectionDtls);
                                }
                                else
                                {
                                    var entry = db.Entry(proposalUnitSelectionDtls);
                                    entry.State = EntityState.Modified;

                                    entry.Property(e => e.CompUnitCode).IsModified = true;
                                    entry.Property(e => e.CompanyCode).IsModified = true;
                                }

                                db.SaveChanges();
                                _adt.InsertAudit("frmProposalUnitSelection", "ProposalUnitSelectionMst", IUMode, proposalUnitSelectionMst.UnitSelectMstID.ToString(), Convert.ToInt32(proposalUnitSelectionMst.ProposalNo));
                            }
                        }
                        catch (Exception)
                        {
                            isTrue = false;
                        }
                    }
                }
                return isTrue;
            }
            return false;
        }

        public bool DeleteUnitDetails(int unitSelectDtlID)
        {
            IUMode = "D";
            using (PDMSEntities db = new PDMSEntities())
            {
                var del = (from t in db.ProposalUnitSelectionDtls
                           where t.UnitSelectDtlID == unitSelectDtlID
                           select t).FirstOrDefault();

                if (del != null)
                {
                    _adt.InsertAudit("frmProposalUnitSelection", "ProposalUnitSelectionDtl", IUMode, "", del.UnitSelectDtlID);
                    db.ProposalUnitSelectionDtls.Remove(del);
                    db.SaveChanges();
                    return true;
                }
            }

            return false;
        }

        private void NotifyMail(List<ProposalUnitSelectionDtl> proposalUnitSelectionDtl, string propNo)
        {

            foreach (var proposalUnitSelectionDtls in proposalUnitSelectionDtl)
            {
                string unitcd = proposalUnitSelectionDtls.CompUnitCode;

                string subject = "Need Manufacturing Feasibility Study : A New Product";
                string body = "A new proposal has been assigned for this unit. Proposal No: " + propNo + ".  " +
                              "Please login into system for more details.";

                // Change will be needed when Dhaka Unit will start their activity through the system.

                if (unitcd == "0001") // Dhaka
                {
                    _mailer.SendMail("anwar.hossain@squaregroup.com; mahmud-splu2@squaregroup.com", subject, body);
                }

                if (unitcd == "0002")  //Pabna
                {
                    _mailer.SendMail("santosh@squaregroup.com; matin@squaregroup.com; m.rahman@squaregroup.com", subject, body);
                }
            }     
        }
    }
}
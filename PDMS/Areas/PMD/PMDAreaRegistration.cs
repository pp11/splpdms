using System.Web.Mvc;

namespace PDMS.Areas.PMD
{
    public class PMDAreaRegistration : AreaRegistration
    {
        public override string AreaName
        {
            get
            {
                return "PMD";
            }
        }

        public override void RegisterArea(AreaRegistrationContext context)
        {
            context.MapRoute(
                "PMD_default",
                "PMD/{controller}/{action}/{id}",
                new { action = "Index", id = UrlParameter.Optional }
            );
        }
    }
}
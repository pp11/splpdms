app.controller("MFRRptHTMLCtrl", function ($scope, $http, $filter) {

    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;

    //*******************GetMFRRptHTMLList***************************************************//
    $scope.GetMFRRptHTMLList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "MFRRptHTML/GetMFRRptHTMLList"
        }).then(function (response) {
            if (response.data !== "") {
                $('#AllMFRDosageModal').modal('show');
                $scope.gridAllMFRDosageOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    };

    //*******************gridAvailableDosageOptions***************************************************//
    var columnAvailableDosageList = [

        { name: 'DosageCode', displayName: "Dosage Form", visible: false },
        { name: 'DosageName', displayName: "Dosage  Form", visible: true, width: "350" },
        { name: 'StrengthInWorld', displayName: "Strength In World ", visible: true, width: "350" },
        { name: 'StrengthInDomestic', displayName: "Strength In Domestic", visible: true, width: "348" }
    ];

    $scope.gridAvailableDosageOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnAvailableDosageList
    };

    //*******************gridDosageStrategyOptions***************************************************//
    var columnDosageStrategyList = [
        { name: 'TherapeuticCode', displayName: "Therapeutic Class", visible: false },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "348" },
        { name: 'DosageForm', displayName: "Dosage Form  ", width: "200" },
        { name: 'Strength', displayName: " Strength ", width: "200" },
        { name: 'Comments', displayName: "Comments", width: "300" }
    ];

    $scope.gridDosageStrategyOptions = {
        enableFiltering: false,
        enableSorting: false,
        enableColumnResizing: false,
        columnDefs: columnDosageStrategyList
    };

    //*****************Get Proposal Info ************

    $scope.GetProposalInfo = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "PMDRpt/GetMFRProposalListRPT"
        }).then(function (response) {
            if (response.data.length > 0) {
                $('#AllProposalModal').modal('show');
                $scope.gridAllProposalOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    };

    //***********all proposal grid*********************

    var columnAllProposalList = [
        { name: 'MfrID', displayName: "MfrID", visible: false },
        { name: 'MfrNo', displayName: "Mfr No", width: "80" },
        { name: 'ProposalDate', displayName: "ProposalDate", visible: false },
        { name: 'MfrDate', displayName: "Mfr Date", visible: false },
        { name: 'ProposalNo', displayName: "Proposal No", width: "90" },
        { name: 'MfrStatus', displayName: "Status", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "400" },
        { name: 'DosageName', displayName: "Dosage Form", width: "300" },
        { name: 'PreparedBy', displayName: "Prepared By", visible: false }
    ];

    $scope.gridAllProposalOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnAllProposalList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickComp = function (row) {
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        if (row.entity.MfrID !== undefined) {
            $scope.uiID = row.entity.MfrID;
            $scope.uiCode = row.entity.MfrNo;
            $scope.MfrNo = row.entity.MfrNo;
            $scope.ProposalDate = row.entity.ProposalDate;
            $scope.MfrDate = row.entity.MfrDate;
            $scope.PreparedDate = row.entity.PreparedDate;
            $scope.PmdApprovedDate = row.entity.PmdApprovedDate;
            $scope.SBHApprovedDate = row.entity.SBHApprovedDate;
            $scope.MarketingApprovedDate = row.entity.MarketingApprovedDate;
            $scope.HoMApporvedDate = row.entity.HoMApporvedDate;
            $scope.Status = row.entity.MfrStatus;
            $scope.SplAvailableDosage = row.entity.SplAvailableDosage;
            $scope.RecommandedDosage = row.entity.RecommandedDosage;

            $scope.ImpactOnExistingProduct = row.entity.ImpactOnExistingProduct;
            $scope.ClinicalAdvantage = row.entity.ClinicalAdvantage;
            $scope.PreparedByComments = row.entity.PreparedByComments;
            $scope.MarketingComments = row.entity.MarketingComments;
            $scope.PmdComments = row.entity.PmdComments;
            $scope.SBHComments = row.entity.SBHComments;
            $scope.HoMComments = row.entity.HoMComments;
            $scope.HoMApprovalStatus = row.entity.HoMApprovalStatus;
            $scope.PmdApprovalStatus = row.entity.PmdApprovalStatus;
            $scope.SBHApprovalStatus = row.entity.SBHApprovalStatus;
            $scope.MartketingApprovalStatus = row.entity.MartketingApprovalStatus;
            $scope.Remarks = row.entity.Remarks;
            $scope.PmdApprovedBy = row.entity.PmdApprovedBy;
            $scope.SBHApprovedBy = row.entity.SBHApprovedBy;
            $scope.PreparedBy = row.entity.PreparedBy;
            $scope.MarketingApprovedBy = row.entity.MarketingApprovedBy;
            $scope.HoMApprovedBy = row.entity.HoMApprovedBy;

            $http({
                method: "POST",
                url: MyApp.rootPath + "MFRDosageFormAnalysis/GetMfrAvailableDose",
                data: { MfrNo: $scope.uiCode }
            }).then(function (response) {
                if (response.data !== "") {
                    $scope.gridAvailableDosageOptions.data = response.data;
                }
            }, function () {
                toastr.warning("Error Occurred");
            });

            $http({
                method: "POST",
                url: MyApp.rootPath + "MFRDosageFormAnalysis/GetMfrDoseStrategy",
                data: { MfrNo: $scope.uiCode }
            }).then(function (response) {
                if (response.data !== "") {
                    $scope.gridDosageStrategyOptions.data = response.data;
                }
            }, function () {
                toastr.warning("Error Occurred");
            });

            $scope.DataSource = row.entity.MarketDataSource;
            $scope.Periods = row.entity.DataSourcePeriod;

            $http({
                method: "POST",
                url: MyApp.rootPath + "MFRMarketAnalysis/GetMfrMarketAnalysisDt",
                data: { MfrNo: $scope.uiCode }
            }).then(function (response) {
                if (response.data.length > 0) {
                    $scope.gridMfrMarketAnalysisDtlOptions.data = response.data;
                }
            }, function () {
                toastr.warning("Error Occurred");
            });

            $http({
                method: "POST",
                url: MyApp.rootPath + "MFRMarketAnalysis/GetMfrDirectCompititorDtl",
                data: { MfrNo: $scope.uiCode }
            }).then(function (response) {
                if (response.data.length > 0) {
                    $scope.gridMfrDirectCompititorDtlOptions.data = response.data;
                }
            }, function () {
                toastr.warning("Error Occurred");
            });

            $http({
                method: "POST",
                url: MyApp.rootPath + "MFRMarketAnalysis/GetMfrIndirectCompititorDtl",
                data: { MfrNo: $scope.uiCode }
            }).then(function (response) {
                if (response.data.length > 0) {
                    $scope.gridMfrIndirectCompititorDtlOptions.data = response.data;
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
            $http({
                method: "POST",
                url: MyApp.rootPath + "MFRMarketAnalysis/GetMfrLeadingBrandPriceDtl",
                data: { MfrNo: $scope.uiCode }
            }).then(function (response) {
                if (response.data.length > 0) {
                    $scope.gridMfrLeadingBrandPriceDtlOptions.data = response.data;
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
            $scope.btnSaveValue = "Update";
        }

        $('#AllProposalModal').modal('hide');
    };

    //***********all proposal grid*********************
    var columnAllMFRDosageList = [
        { name: 'MfrID', displayName: "MfrID", visible: false },
        { name: 'MfrNo', displayName: "Mfr No", width: "100" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "100" },
        { name: 'MfrStatus', displayName: "Status", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "200" },
        { name: 'SplAvailableDosage', displayName: "Spl Available Dosage", width: "150" },
        { name: 'RecommandedDosage', displayName: "Recommanded Dosage", width: "150" },
        { name: 'ImpactOnExistingProduct', displayName: "Impact On Existing Product", visible: false },
        { name: 'ClinicalAdvantage', displayName: "Clinical Advantage", visible: false },
        { name: 'PreparedByComments', displayName: "Prepared By Comments", visible: false },
        { name: 'MarketingComments', displayName: "Marketing Comments", visible: false },
        { name: 'PmdComments', displayName: "PMD Comments", visible: false },
        { name: 'HoMComments', displayName: "HOM Comments", visible: false },
        { name: 'HoMApprovalStatus', displayName: "HoM Approval Status", visible: false },
        { name: 'PmdApprovalStatus', displayName: "Pmd Approval Status", visible: false },
        { name: 'MartketingApprovalStatus', displayName: "Martketing Approval Status", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false }
    ];

    $scope.gridAllMFRDosageOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnAllMFRDosageList,
        rowTemplate: rowMFRDosageTemplate()
    };

    function rowMFRDosageTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowMFRDosageDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }

    $scope.rowMFRDosageDblClickComp = function (row) {
        $scope.Reset();
        $scope.DocTrackNo = "";
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        if (row.entity.MfrID !== undefined) {
            $scope.uiID = row.entity.MfrID;
            $scope.uiCode = row.entity.MfrNo;
            $scope.Status = row.entity.MfrStatus;
            $scope.SplAvailableDosage = row.entity.SplAvailableDosage;
            $scope.RecommandedDosage = row.entity.RecommandedDosage;
            $scope.ImpactOnExistingProduct = row.entity.ImpactOnExistingProduct;
            $scope.ClinicalAdvantage = row.entity.ClinicalAdvantage;
            $scope.PreparedByComments = row.entity.PreparedByComments;
            $scope.MarketingComments = row.entity.MarketingComments;
            $scope.PmdComments = row.entity.PmdComments;
            $scope.SBHComments = row.entity.SBHComments;
            $scope.HoMComments = row.entity.HoMComments;
            $scope.HoMApprovalStatus = row.entity.HoMApprovalStatus;
            $scope.PmdApprovalStatus = row.entity.PmdApprovalStatus;
            $scope.SBHApprovalStatus = row.entity.SBHApprovalStatus;
            $scope.MartketingApprovalStatus = row.entity.MartketingApprovalStatus;
            $scope.Remarks = row.entity.Remarks;

            $http({
                method: "POST",
                url: MyApp.rootPath + "MFRRptHTML/GetMfrAvailableDose",
                data: { MfrNo: $scope.uiCode }
            }).then(function (response) {
                if (response.data !== "") {
                    $scope.gridAvailableDosageOptions.data = response.data;
                }
            }, function () {
                toastr.warning("Error Occurred");
            });

            $http({
                method: "POST",
                url: MyApp.rootPath + "MFRRptHTML/GetMfrDoseStrategy",
                data: { MfrNo: $scope.uiCode }
            }).then(function (response) {
                if (response.data !== "") {
                    $scope.gridDosageStrategyOptions.data = response.data;
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
            $scope.btnSaveValue = "Update";
        }

        $('#AllMFRDosageModal').modal('hide');
        $scope.GetDocinfo($scope.uiID);
    };

    //----------------------------------------------------------------------------------

    //*****grid MfrMarketAnalysis Dtl Options****************

    var columnMfrMarketAnalysisDtlList = [

        { name: 'TherapeuticCode', displayName: "TherapeuticClass", visible: false },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "330" },
        { name: 'MarketSizeInTk', displayName: "Market Size(Cr. Tk.)", width: "330" },
        { name: 'Growth', displayName: "Growth (%)", width: "194" },
        { name: 'Evolution', displayName: "Evolution", width: "194" }
    ];

    $scope.gridMfrMarketAnalysisDtlOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnMfrMarketAnalysisDtlList
    };

    //*********Competitive Market Situation : Direct Competitor *******

    var columnMfrDirectCompititorDtlList = [

        { name: 'TherapeuticCode', displayName: "Therapeutic ", visible: false },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "300" },
        { name: 'Brand', displayName: "Brand", width: "150" },
        { name: 'CompanyCode', displayName: " CompanyCode ", visible: false },
        { name: 'CompanyName', displayName: " Company ", width: "200" },
        { name: 'MatValueInCr', displayName: " Value(Cr. Tk.)", width: "150" },
        { name: 'MatShare', displayName: " Share (%) ", width: "124" },
        { name: 'Growth', displayName: " Growth (%) ", width: "124" }
    ];

    $scope.gridMfrDirectCompititorDtlOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnMfrDirectCompititorDtlList
    };

    //*********Competitive Market Situation : Indirect Competitor *******

    var columnMfrIndirectCompititorDtlList = [

        { name: 'TherapeuticCode', displayName: "Therapeutic ", visible: false },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "300" },
        { name: 'Brand', displayName: "Brand", width: "150" },
        { name: 'CompanyCode', displayName: " CompanyCode ", visible: false },
        { name: 'CompanyName', displayName: " Company ", width: "200" },
        { name: 'MatValueInCr', displayName: " Value(Cr. Tk.)", width: "150" },
        { name: 'MatShare', displayName: " Share (%) ", width: "124" },
        { name: 'Growth', displayName: " Growth (%) ", width: "124" }
    ];

    $scope.gridMfrIndirectCompititorDtlOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnMfrIndirectCompititorDtlList
    };

    var columnMfrLeadingBrandPriceDtlList = [

        { name: 'TherapeuticCode', displayName: "Therapeutic ", visible: false },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "300" },
        { name: 'Brand', displayName: "Brand  ", width: "250" },
        { name: 'PackSizeCode', displayName: " PackSizeCode ", visible: false },
        { name: 'PackSizeName', displayName: " Pack Size", width: "200" },
        { name: 'PricePerPack', displayName: " Price Per Pack(TK)", width: "149" },
        { name: 'PricePerUnit', displayName: " Unit Price (TK)", width: "149" }
    ];

    $scope.gridMfrLeadingBrandPriceDtlOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnMfrLeadingBrandPriceDtlList
    };

    //*******************Reset***************************************************//
    $scope.Reset = function () {
        $scope.uiID = "";
        $scope.uiCode = "";
        $scope.ProposalNo = "";
        $scope.SplAvailableDosage = "";
        $scope.RecommandedDosage = "";
        $scope.Status = "";
        $scope.ImpactOnExistingProduct = "";
        $scope.ClinicalAdvantage = "";
        $scope.PreparedByComments = "";
        $scope.MarketingComments = "";
        $scope.PmdComments = "";
        $scope.HoMComments = "";
        $scope.HoMApprovalStatus = "";
        $scope.PmdApprovalStatus = "";
        $scope.MartketingApprovalStatus = "";
        $scope.Remarks = "";
        $scope.gridAvailableDosageOptions.data = [];
        $scope.gridDosageStrategyOptions.data = [];
        $scope.gridMfrMarketAnalysisDtlOptions.data = [];
        $scope.gridMfrDirectCompititorDtlOptions.data = [];
        $scope.gridMfrIndirectCompititorDtlOptions.data = [];
        $scope.gridMfrLeadingBrandPriceDtlOptions.data = [];
        $scope.GenericStrength = "";
        $scope.MfrDate = "";
        $scope.MfrNo = "";
        $scope.Periods = "";
        $scope.DataSource = "";
        $scope.ProposalDate = "";
        $scope.DosageName = "";

        $scope.PreparedBy = "";
        $scope.PmdApprovedBy = "";
        $scope.MarketingApprovedBy = "";
        $scope.HoMApprovedBy = "";

        $scope.PreparedDate = "";
        $scope.PmdApprovedDate = "";
        $scope.MarketingApprovedDate = "";
        $scope.HoMApporvedDate = "";

        $scope.SBHApprovedBy = "";
        $scope.SBHApprovedDate = "";
        $scope.SBHComments = "";
        $scope.SBHApprovalStatus = "";
    };
    var pdf, page_section, HTML_Width, HTML_Height, top_left_margin, PDF_Width, PDF_Height, canvas_image_width, canvas_image_height;

    function calculatePDF_height_width(selector, index) {
        page_section = $(selector);
        HTML_Width = page_section.width();
        HTML_Height = page_section.height();
        top_left_margin = 100;
        PDF_Width = HTML_Width + (top_left_margin * 2);
        PDF_Height = (PDF_Width * 1.2) + (top_left_margin * 2);
        canvas_image_width = HTML_Width;
        canvas_image_height = HTML_Height;
    }

    //Generate PDF
    $scope.printDiv = function () {
        $(".loader").removeClass('ng-hide');
        $(".form-horizontal").addClass('blur');
        pdf = "";
        //html2canvas($("#PrintIDHeader")[0], { allowTaint: true }).then(function (canvas) {

        //    calculatePDF_height_width("#PrintIDHeader", 1);
        //    var imgData = canvas.toDataURL("image/png", 1.0);
        //    pdf = new jsPDF('p', 'pt', [PDF_Width, PDF_Height]);
        //    pdf.addImage(imgData, 'JPG', top_left_margin, top_left_margin, HTML_Width, HTML_Height);


        //});
        $("#PrintIDHeader").show();
        html2canvas($("#PrintID1")[0], { scale: 2 }).then(function (canvas) {

            calculatePDF_height_width("#PrintID1", 0);
            var imgData = canvas.toDataURL("image/png", 1.0);
            pdf = new jsPDF('p', 'pt', [PDF_Width, PDF_Height]);
            pdf.addImage(imgData, 'JPG', top_left_margin, top_left_margin - 50, HTML_Width, (HTML_Height - 150) * 1.5);
            $("#PrintIDHeader").hide();
        });

        html2canvas($("#PrintID2")[0], { scale: 2 }).then(function (canvas) {

            calculatePDF_height_width("#PrintID2", 1);
            var imgData = canvas.toDataURL("image/png", 1.0);
            pdf.addPage(PDF_Width, PDF_Height);
            pdf.addImage(imgData, 'JPG', top_left_margin, top_left_margin, HTML_Width, (HTML_Height - 75) * 1.5);
            
            setTimeout(function () {
                //Save PDF Doc	
                pdf.save("MFRReport_" + $scope.ProposalNo + ".pdf");
                $(".loader").addClass('ng-hide');
                $(".form-horizontal").removeClass('blur');
                //Generate BLOB object
                //var blob = pdf.output("blob");

                //Getting URL of blob object
                //var blobURL = URL.createObjectURL(blob);

                //Showing PDF generated in iFrame element
                //var iframe = document.getElementById('sample-pdf');
                //iframe.src = blobURL;

                //Setting download link
                // var downloadLink = document.getElementById('pdf-download-link');
                //downloadLink.href = blobURL;

                // $("#sample-pdf").slideDown();
                //$("#downloadbtn").show();
            });
        });
    };
});
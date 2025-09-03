document.addEventListener('DOMContentLoaded', function() {
    const reasonSelect = document.getElementById('reason');
    const statusSelect = document.getElementById('status');
    const providerSelect = document.getElementById('provider');
    const locationSelect = document.getElementById('location');
    const employeeSelect = document.getElementById('employee');

    // Data for dropdowns
    const reasons = [
        'Annual Physical', 'Appointment', 'Call for E-Prescription', 'Calling Billing Department', 'Cancel Appt.',
        'Chart Review', 'Collection', 'Complaint- Front Desk', 'Complaint- PR', 'Complaint- Provider',
        'Complaint- Refill', 'Confirm Appt.', 'Covid in Person', 'Covid Virtual', 'Document Upload', 
        'Documents Review', 'Email', 'Fax', 'Follow-up Appt.', 'Forms Fill', 'Forms Sent', 'Front Desk Call',
        'Gaps in Care', 'Information about Appt.', 'Information about Medical Records', 'Insurance Call', 
        'Insurance Referral', 'Invoice Sent', 'Klara', 'Lab Corp', 'Labs Review', 'Lab Results', 'Labs in Document',
        'Lab Reconcile', 'LVM', 'LVM Follow-up Appt.', 'LVM for Lab Results', 'LVM for Triage', 'Medical Records Sent',
        'New Patient', 'New Patient Appt.', 'Nexhealth', 'Nexhealth Bad Review', 'Nexhealth Forms Review', 
        'Other Facility', 'Others', 'Out Bound Call', 'Partial Triage', 'Patient Case', 'Patient Gain', 
        'Patient Gain Message', 'Patient Gain Missed Call Follow-up', 'Patient Registration', 'Pharmacy Call',
        'Pre Certification', 'Prescription', 'Prior Authorization', 'Progress Note Review', 'Quest', 
        'Radiology Document Upload', 'Radiology Review', 'Referral', 'Refill Query', 'Request Information', 
        'Reschedule', 'Spanish Speaker', 'Summary of Care', 'Tele Visit', 'Tele-encounter', 'Triage'
    ];

    const locations = ['KT', 'OT', 'RT1', 'CC', 'PG', 'FC', 'FB', 'HM', 'WB'];

    const providers = [
        'Alexandria Alberto', 'Kim Soojin', 'Anna Lee', 'Shakeela Toukhi', 'Dean Roosevelt', 'Warren Henslee',
        'Juhee Bong', 'Barbara Szita', 'Aurea Sanzetenea', 'Pagano Samantha', 'Myrgine Barosy', 'Mary Bracken',
        'Jennifer Csontos', 'Dinesh Joshi', 'Purnima Joshi', 'Mahendra Joshi', 'Rajesh Puri', 'Carlos Perez',
        'Gurneet Kaur', 'Pezhman Mobasher'
    ];

    // Helper function to populate dropdowns
    function populateDropdown(selectElement, options) {
        options.forEach(option => {
            let opt = document.createElement('option');
            opt.value = option;
            opt.innerText = option;
            selectElement.appendChild(opt);
        });
    }

    populateDropdown(reasonSelect, reasons);
    populateDropdown(providerSelect, providers);
    populateDropdown(locationSelect, locations);

    // Form submission handler
    document.getElementById('dailyEntryForm').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Form Submitted');
    });
});
